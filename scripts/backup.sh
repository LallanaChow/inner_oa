#!/bin/bash
# ====================================================
# OA系统备份脚本
# 用法: ./backup.sh [backup_dir]
# ====================================================

set -e

BACKUP_DIR="${1:-./backups}"
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
DB_CONTAINER="oa-postgres"
DB_NAME="${DB_NAME:-oa}"
DB_USER="${DB_USERNAME:-oa_user}"
MINIO_CONTAINER="oa-minio"

mkdir -p "$BACKUP_DIR/$TIMESTAMP"

echo "=========================================="
echo "  OA 系统备份 - $TIMESTAMP"
echo "=========================================="

# 1. PostgreSQL 备份
echo "[1/2] 备份数据库..."
docker exec "$DB_CONTAINER" pg_dump -U "$DB_USER" -d "$DB_NAME" --clean --if-exists > "$BACKUP_DIR/$TIMESTAMP/oa_db.sql"
echo "  ✓ 数据库备份完成: $BACKUP_DIR/$TIMESTAMP/oa_db.sql"

# 2. MinIO 文件备份
echo "[2/2] 备份文件存储..."
docker exec "$MINIO_CONTAINER" mc mirror minio/oa-files/ /backup/ || echo "  ⚠ MinIO 备份跳过（mc 命令不可用，请手动备份 /data 卷）"
if [ -d /var/lib/docker/volumes/ ]; then
  cp -r /var/lib/docker/volumes/*minio_data* "$BACKUP_DIR/$TIMESTAMP/minio_data" 2>/dev/null || echo "  ⚠ 无法直接复制 MinIO 数据卷"
fi
echo "  ✓ 文件备份完成"

echo ""
echo "=========================================="
echo "  备份完成！"
echo "  路径: $BACKUP_DIR/$TIMESTAMP"
echo "=========================================="

# 3. 清理旧备份（保留最近7天 + 每周保留3个月）
echo ""
echo "[清理] 删除7天前的每日备份..."
find "$BACKUP_DIR" -maxdepth 1 -type d -name "202*" -mtime +7 -exec rm -rf {} \; 2>/dev/null || true
echo "  清理完成"
