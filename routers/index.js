import express from 'express';
import todoRoutes from './todoRoutes.js';

const router = express.Router();

// ========================================
// API 라우트 등록
// ========================================

// Todo 관련 라우트
router.use('/todos', todoRoutes);

// ========================================
// 향후 추가 가능한 라우트
// ========================================

// 사용자 인증 라우트 (예정)
// router.use('/auth', authRoutes);

// 사용자 관리 라우트 (예정)
// router.use('/users', userRoutes);

// 카테고리 관리 라우트 (예정)
// router.use('/categories', categoryRoutes);

export default router;
