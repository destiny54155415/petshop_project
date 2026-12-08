import { all, call, fork, put, takeLatest } from 'redux-saga/effects';
import axios from 'axios';
import {
  CHECK_EMAIL_FAILURE,
  CHECK_EMAIL_REQUEST,
  CHECK_EMAIL_SUCCESS,
} from '../reducers/user';

const client = axios.create({
  baseURL: 'http://localhost:3065',
});

function checkEmailApi(nickname) {
  return client.get('/user/checkEmail', { params: { nickname } });
}

function* checkEmail(action) {
  try {
    const result = yield call(checkEmailApi, action.data);
    yield put({
      type: CHECK_EMAIL_SUCCESS,
      data: result.data,
      nickname: action.data,
    });
  } catch (err) {
    yield put({
      type: CHECK_EMAIL_FAILURE,
      error: err.response?.data?.message || err.message,
    });
  }
}

function* watchCheckEmail() {
  yield takeLatest(CHECK_EMAIL_REQUEST, checkEmail);
}

export default function* userSaga() {
  yield all([fork(watchCheckEmail)]);
}
