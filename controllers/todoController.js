import Todo from '../models/Todo.js';

// 모든 할일 조회
export const getAllTodos = async (req, res) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      count: todos.length,
      data: todos
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '할일 목록을 불러오는데 실패했습니다.',
      error: error.message
    });
  }
};

// 특정 할일 조회
export const getTodoById = async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);
    
    if (!todo) {
      return res.status(404).json({
        success: false,
        message: '할일을 찾을 수 없습니다.'
      });
    }

    res.json({
      success: true,
      data: todo
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '할일을 불러오는데 실패했습니다.',
      error: error.message
    });
  }
};

// 새 할일 생성
export const createTodo = async (req, res) => {
  try {
    const todo = await Todo.create(req.body);
    
    res.status(201).json({
      success: true,
      message: '할일이 성공적으로 생성되었습니다.',
      data: todo
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: '할일 생성에 실패했습니다.',
      error: error.message
    });
  }
};

// 할일 수정
export const updateTodo = async (req, res) => {
  try {
    const todo = await Todo.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,  // 수정된 문서 반환
        runValidators: true  // 유효성 검사 실행
      }
    );

    if (!todo) {
      return res.status(404).json({
        success: false,
        message: '할일을 찾을 수 없습니다.'
      });
    }

    res.json({
      success: true,
      message: '할일이 성공적으로 수정되었습니다.',
      data: todo
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: '할일 수정에 실패했습니다.',
      error: error.message
    });
  }
};

// 할일 삭제
export const deleteTodo = async (req, res) => {
  try {
    const todo = await Todo.findByIdAndDelete(req.params.id);

    if (!todo) {
      return res.status(404).json({
        success: false,
        message: '할일을 찾을 수 없습니다.'
      });
    }

    res.json({
      success: true,
      message: '할일이 성공적으로 삭제되었습니다.',
      data: todo
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '할일 삭제에 실패했습니다.',
      error: error.message
    });
  }
};

// 할일 완료 상태 토글
export const toggleTodoComplete = async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);

    if (!todo) {
      return res.status(404).json({
        success: false,
        message: '할일을 찾을 수 없습니다.'
      });
    }

    todo.completed = !todo.completed;
    await todo.save();

    res.json({
      success: true,
      message: `할일이 ${todo.completed ? '완료' : '미완료'}로 변경되었습니다.`,
      data: todo
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '할일 상태 변경에 실패했습니다.',
      error: error.message
    });
  }
};

