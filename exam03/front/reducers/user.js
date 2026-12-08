export const SEARCH_USERS_REQUEST = 'SEARCH_USERS_REQUEST';
export const SEARCH_USERS_SUCCESS = 'SEARCH_USERS_SUCCESS';
export const SEARCH_USERS_FAILURE = 'SEARCH_USERS_FAILURE';

export const UPDATE_USER_REQUEST = 'UPDATE_USER_REQUEST';
export const UPDATE_USER_SUCCESS = 'UPDATE_USER_SUCCESS';
export const UPDATE_USER_FAILURE = 'UPDATE_USER_FAILURE';

export const DELETE_USER_REQUEST = 'DELETE_USER_REQUEST';
export const DELETE_USER_SUCCESS = 'DELETE_USER_SUCCESS';
export const DELETE_USER_FAILURE = 'DELETE_USER_FAILURE';

export const initialState = {
  users: [],
  keyword: '',
  error: null,
};

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case SEARCH_USERS_REQUEST:
    case UPDATE_USER_REQUEST:
    case DELETE_USER_REQUEST:
      return { ...state, error: null };
    case SEARCH_USERS_SUCCESS:
      return { ...state, users: action.data, keyword: action.keyword };
    case UPDATE_USER_SUCCESS:
      return {
        ...state,
        users: state.users.map((user) => (
          user.id === action.data.id ? action.data : user
        )),
      };
    case DELETE_USER_SUCCESS:
      return {
        ...state,
        users: state.users.filter((user) => user.id !== action.data),
      };
    case SEARCH_USERS_FAILURE:
    case UPDATE_USER_FAILURE:
    case DELETE_USER_FAILURE:
      return { ...state, error: action.error };
    default:
      return state;
  }
};

export default reducer;
