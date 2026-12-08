const express = require('express');

const router = express.Router();

let users = [
  { id: 1, nickname: '4번', age: 4 },
  { id: 2, nickname: '3번', age: 3 },
  { id: 3, nickname: '2번', age: 2 },
  { id: 4, nickname: '1번', age: 1 },
];

router.get('/', (req, res) => {
  const keyword = String(req.query.nickname || '').trim();
  const list = keyword
    ? users.filter((user) => user.nickname.includes(keyword))
    : users;
  res.json(list);
});

router.patch('/:id', (req, res) => {
  const user = users.find((item) => item.id === Number(req.params.id));
  if (!user) return res.status(404).json({ message: '사용자를 찾을 수 없습니다.' });
  const nickname = String(req.body.nickname || '').trim();
  const age = Number(req.body.age);
  if (!nickname || Number.isNaN(age)) {
    return res.status(400).json({ message: '닉네임과 나이를 확인하세요.' });
  }
  user.nickname = nickname;
  user.age = age;
  return res.json(user);
});

router.delete('/:id', (req, res) => {
  const id = Number(req.params.id);
  const next = users.filter((item) => item.id !== id);
  if (next.length === users.length) {
    return res.status(404).json({ message: '사용자를 찾을 수 없습니다.' });
  }
  users = next;
  return res.json({ id });
});

module.exports = router;
