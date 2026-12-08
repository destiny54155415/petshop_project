import { all, call, fork, put, select, takeLatest } from 'redux-saga/effects';
import axios from 'axios';
import {
  DELETE_USER_FAILURE,
  DELETE_USER_REQUEST,
  DELETE_USER_SUCCESS,
  SEARCH_USERS_FAILURE,
  SEARCH_USERS_REQUEST,
  SEARCH_USERS_SUCCESS,
  UPDATE_USER_FAILURE,
  UPDATE_USER_REQUEST,
  UPDATE_USER_SUCCESS,
} from '../reducers/user';

const client = axios.create({ baseURL: 'http://localhost:3065' });

function searchUsersApi(keyword) {
  return client.get('/user', { params: { nickname: keyword } });
}

function* searchUsers(action) {
  try {
    const keyword = action.data || '';
    const result = yield call(searchUsersApi, keyword);
    yield put({ type: SEARCH_USERS_SUCCESS, data: result.data, keyword });
  } catch (err) {
    yield put({
      type: SEARCH_USERS_FAILURE,
      error: err.response?.data?.message || err.message,
    });
  }
}

function* watchSearchUsers() {
  yield takeLatest(SEARCH_USERS_REQUEST, searchUsers);
}

function updateUserApi(data) {
  return client.patch(`/user/${data.id}`, { nickname: data.nickname, age: data.age });
}

function* updateUser(action) {
  try {
    const result = yield call(updateUserApi, action.data);
    yield put({ type: UPDATE_USER_SUCCESS, data: result.data });
    const keyword = yield select((state) => state.user.keyword);
    yield put({ type: SEARCH_USERS_REQUEST, data: keyword });
  } catch (err) {
    yield put({
      type: UPDATE_USER_FAILURE,
      error: err.response?.data?.message || err.message,
    });
  }
}

function* watchUpdateUser() {
  yield takeLatest(UPDATE_USER_REQUEST, updateUser);
}

function deleteUserApi(id) {
  return client.delete(`/user/${id}`);
}

function* deleteUser(action) {
  try {
    yield call(deleteUserApi, action.data);
    yield put({ type: DELETE_USER_SUCCESS, data: action.data });
    const keyword = yield select((state) => state.user.keyword);
    yield put({ type: SEARCH_USERS_REQUEST, data: keyword });
  } catch (err) {
    yield put({
      type: DELETE_USER_FAILURE,
      error: err.response?.data?.message || err.message,
    });
  }
}

function* watchDeleteUser() {
  yield takeLatest(DELETE_USER_REQUEST, deleteUser);
}

export default function* userSaga() {
  yield all([
    fork(watchSearchUsers),
    fork(watchUpdateUser),
    fork(watchDeleteUser),
  ]);
}
