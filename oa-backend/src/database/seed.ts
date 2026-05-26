import { DataSource } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User, UserRole } from '../modules/user/user.entity';
import { Department } from '../modules/department/department.entity';

/**
 * 数据库种子脚本
 *
 * 用途：首次部署后初始化基础数据（管理员账号 + 组织架构）
 * 运行：npx ts-node src/database/seed.ts
 */
async function seed() {
  // 使用独立的 DataSource（不同于 Nest.js 运行时）
  const ds = new DataSource({
    type: 'postgres',
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432', 10),
    username: process.env.DB_USERNAME || 'postgres',
    password: process.env.DB_PASSWORD || 'rogger780504',
    database: process.env.DB_NAME || 'oa',
    entities: [User, Department],
    synchronize: true, // seed 脚本允许自动建表
  });

  await ds.initialize();
  console.log('[seed] 数据库已连接');

  const userRepo = ds.getRepository(User);
  const deptRepo = ds.getRepository(Department);

  // === 检查是否已初始化 ===
  const existingAdmin = await userRepo.findOne({ where: { account: 'admin' } });
  if (existingAdmin) {
    console.log('[seed] 数据库已初始化，跳过');
    await ds.destroy();
    return;
  }

  // === 创建部门 ===
  const departments = await deptRepo.save([
    deptRepo.create({ name: '总经办' }),
    deptRepo.create({ name: '技术部' }),
    deptRepo.create({ name: '生产部' }),
    deptRepo.create({ name: '采购部' }),
    deptRepo.create({ name: '质检部' }),
    deptRepo.create({ name: '财务部' }),
    deptRepo.create({ name: '行政部' }),
  ]);
  console.log(`[seed] 创建 ${departments.length} 个部门`);

  // === 创建管理员（老板）===
  const passwordHash = await bcrypt.hash('admin123', 10);
  await userRepo.save(
    userRepo.create({
      name: '超级管理员',
      account: 'admin',
      password_hash: passwordHash,
      role: UserRole.ADMIN,
      department_id: departments[0].id, // 总经办
      must_change_password: true, // 首次登录强制改密
    }),
  );
  console.log('[seed] 创建超级管理员 (admin / admin123，首次登录强制改密)');

  // === 设置部门主管 ===
  await userRepo.save([
    userRepo.create({
      name: '张三',
      account: 'zhangsan',
      password_hash: await bcrypt.hash('12345678', 10),
      role: UserRole.DEPT_HEAD,
      department_id: departments[1].id, // 技术部
      must_change_password: true,
    }),
    userRepo.create({
      name: '李四',
      account: 'lisi',
      password_hash: await bcrypt.hash('12345678', 10),
      role: UserRole.DEPT_HEAD,
      department_id: departments[2].id, // 生产部
      must_change_password: true,
    }),
    userRepo.create({
      name: '王五',
      account: 'wangwu',
      password_hash: await bcrypt.hash('12345678', 10),
      role: UserRole.EMPLOYEE,
      department_id: departments[2].id, // 生产部员工
      must_change_password: true,
    }),
  ]);
  console.log('[seed] 创建示例用户 (zhangsan / lisi / wangwu，密码均为 12345678)');

  await ds.destroy();
  console.log('[seed] 初始化完成');
}

seed().catch((err) => {
  console.error('[seed] 初始化失败:', err);
  process.exit(1);
});
