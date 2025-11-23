import express from 'express';
import {
  getAllTodos,
  getTodoById,
  createTodo,
  updateTodo,
  deleteTodo,
  toggleTodoComplete
} from '../controllers/todoController.js';

const router = express.Router();

// ========================================
// 할일 조회 라우트
// ========================================

// 모든 할일 조회
router.get('/', getAllTodos);

// 특정 할일 조회
router.get('/:id', getTodoById);

// ========================================
// 할일 생성 라우트
// ========================================

// 새 할일 생성
router.post('/', createTodo);

// ========================================
// 할일 수정 라우트
// ========================================

// 할일 전체 수정
router.put('/:id', updateTodo);

// 할일 완료 상태 토글
router.patch('/:id/toggle', toggleTodoComplete);

// ========================================
// 할일 삭제 라우트
// ========================================

// 할일 삭제
router.delete('/:id', deleteTodo);

export default router;
