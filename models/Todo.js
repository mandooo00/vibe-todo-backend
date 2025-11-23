import mongoose from 'mongoose';

const todoSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, '할일 제목은 필수입니다.'],
      trim: true,
      maxlength: [200, '제목은 200자를 초과할 수 없습니다.']
    },
    description: {
      type: String,
      trim: true,
      maxlength: [1000, '설명은 1000자를 초과할 수 없습니다.']
    },
    completed: {
      type: Boolean,
      default: false
    },
    priority: {
      type: String,
      enum: ['low', 'medium', 'high'],
      default: 'medium'
    },
    dueDate: {
      type: Date
    },
    tags: [{
      type: String,
      trim: true
    }]
  },
  {
    timestamps: true  // createdAt, updatedAt 자동 생성
  }
);

// 인덱스 생성 (검색 성능 향상)
todoSchema.index({ completed: 1, createdAt: -1 });
todoSchema.index({ tags: 1 });

const Todo = mongoose.model('Todo', todoSchema);

export default Todo;
