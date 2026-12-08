const express = require('express');
const session = require('express-session');
const cors = require('cors');
const userRouter = require('./routes/user');

const app = express();
const PORT = process.env.PORT || 3065;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true,
}));

app.use(session({
  name: 'connect.sid',
  secret: 'exam01-logout-secret',
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: false,
    sameSite: 'lax',
    maxAge: 1000 * 60 * 60,
  },
}));

app.use('/user', userRouter);

app.get('/', (req, res) => {
  res.send('exam01 express');
});

app.listen(PORT, () => {
  console.log(`HTTP 서버 실행 중 http://localhost:${PORT}`);
});
