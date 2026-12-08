const express = require('express');

const router = express.Router();

const users = [
  { id: 1, name: 'test@test.com', email: 'test', age: 1, password: '1234' },
  { id: 2, name: '1번', email: '1', age: 1, password: '1234' },
  { id: 3, name: '2번', email: '2', age: 2, password: '1234' },
  { id: 4, name: '3번', email: '3', age: 3, password: '1234' },
  { id: 5, name: '4번', email: '4', age: 4, password: '1234' },
];

function toPublic(user) {
  return { id: user.id, name: user.name, email: user.email, age: user.age };
}

router.post('/login', (req, res) => {
  const { userId, password } = req.body;
  const user = users.find((item) => item.email === userId && item.password === password);
  if (!user) {
    return res.status(401).json({ message: '아이디 또는 비밀번호가 올바르지 않습니다.' });
  }
  req.session.user = toPublic(user);
  return res.json({ message: '로그인 성공', user: req.session.user });
});

router.post('/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ message: '로그아웃 실패' });
    }
    res.clearCookie('connect.sid');
    return res.json({ message: '로그아웃 성공' });
  });
});

router.get('/me', (req, res) => {
  if (!req.session.user) {
    return res.status(401).json({ message: '로그인이 필요합니다.' });
  }
  return res.json(req.session.user);
});

router.get('/', (req, res) => {
  if (!req.session.user) {
    return res.status(401).json({ message: '로그인이 필요합니다.' });
  }
  return res.json(users.map(toPublic));
});

module.exports = router;
