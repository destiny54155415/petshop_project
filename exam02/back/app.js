const express = require('express');
const cors = require('cors');
const userRouter = require('./routes/user');

const app = express();
const PORT = process.env.PORT || 3065;

app.use(express.json());
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true,
}));

app.use('/user', userRouter);

app.listen(PORT, () => {
  console.log(`HTTP 서버 실행 중 http://localhost:${PORT}`);
});
