import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import apiRoutes from './routers/index.js';

// 환경 변수 로드
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/todo-db';

// 환경변수 확인 로그
console.log('🔍 환경변수 확인:');
console.log('PORT:', PORT);
console.log('MONGO_URI:', MONGO_URI ? '✅ 설정됨' : '❌ 없음');
console.log('NODE_ENV:', process.env.NODE_ENV || 'development');

// 미들웨어
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 기본 라우트
app.get('/', (req, res) => {
  res.json({ 
    message: 'Todo Backend API',
    status: 'running',
    endpoints: {
      todos: '/api/todos'
    }
  });
});

// API 라우트
app.use('/api', apiRoutes);

// MongoDB 연결
mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB 연결 성공!');
    
    // MongoDB 연결 성공 후 서버 시작
    app.listen(PORT, () => {
      console.log(`🚀 서버가 포트 ${PORT}번에서 실행 중입니다.`);
    });
  })
  .catch((error) => {
    console.error('❌ MongoDB 연결 실패:', error.message);
    process.exit(1);
  });

// MongoDB 연결 이벤트 핸들러
mongoose.connection.on('disconnected', () => {
  console.log('⚠️ MongoDB 연결이 끊어졌습니다.');
});

mongoose.connection.on('error', (error) => {
  console.error('❌ MongoDB 에러:', error);
});

