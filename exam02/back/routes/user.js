const express = require('express');

const router = express.Router();

const nicknames = ['test', '1번', '2번', '3번', '4번', 'admin'];

router.get('/checkEmail', (req, res) => {
  const nickname = String(req.query.nickname || '').trim();
  if (!nickname) {
    return res.status(400).json({ message: '닉네임을 입력하세요.' });
  }
  const available = !nicknames.includes(nickname);
  return res.json({
    available,
    message: available ? '사용 가능한 닉네임입니다.' : '이미 사용 중인 닉네임입니다.',
  });
});

module.exports = router;
