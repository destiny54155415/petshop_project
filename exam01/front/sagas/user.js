import { all, call, fork, put, takeLatest } from 'redux-saga/effects';
import axios from 'axios';
import {
  LOAD_ME_FAILURE,
  LOAD_ME_REQUEST,
  LOAD_ME_SUCCESS,
  LOAD_USER_FAILURE,
  LOAD_USER_REQUEST,
  LOAD_USER_SUCCESS,
  LOG_IN_FAILURE,
  LOG_IN_REQUEST,
  LOG_IN_SUCCESS,
  LOG_OUT_FAILURE,
  LOG_OUT_REQUEST,
  LOG_OUT_SUCCESS,
} from '../reducers/user';

const client = axios.create({
  baseURL: 'http://localhost:3065',
  withCredentials: true,
});

function loginApi(data) {
  return client.post('/user/login', data);
}

function* login(action) {
  try {
    const result = yield call(loginApi, action.data);
    yield put({ type: LOG_IN_SUCCESS, data: result.data.user });
  } catch (err) {
    yield put({
      type: LOG_IN_FAILURE,
      error: err.response?.data?.message || err.message,
    });
  }
}

function* watchLogin() {
  yield takeLatest(LOG_IN_REQUEST, login);
}

function logoutApi() {
  return client.post('/user/logout');
}

function* logout() {
  try {
    yield call(logoutApi);
    yield put({ type: LOG_OUT_SUCCESS });
  } catch (err) {
    yield put({
      type: LOG_OUT_FAILURE,
      error: err.response?.data?.message || err.message,
    });
  }
}

function* watchLogout() {
  yield takeLatest(LOG_OUT_REQUEST, logout);
}

function loadMeApi() {
  return client.get('/user/me');
}

function* loadMe() {
  try {
    const result = yield call(loadMeApi);
    yield put({ type: LOAD_ME_SUCCESS, data: result.data });
  } catch (err) {
    yield put({ type: LOAD_ME_FAILURE });
  }
}

function* watchLoadMe() {
  yield takeLatest(LOAD_ME_REQUEST, loadMe);
}

function loadUsersApi() {
  return client.get('/user');
}

function* loadUsers() {
  try {
    const result = yield call(loadUsersApi);
    yield put({ type: LOAD_USER_SUCCESS, data: result.data });
  } catch (err) {
    yield put({
      type: LOAD_USER_FAILURE,
      error: err.response?.data?.message || err.message,
    });
  }
}

function* watchLoadUsers() {
  yield takeLatest(LOAD_USER_REQUEST, loadUsers);
}

export default function* userSaga() {
  yield all([
    fork(watchLogin),
    fork(watchLogout),
    fork(watchLoadMe),
    fork(watchLoadUsers),
  ]);
}
