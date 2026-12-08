export const LOG_IN_REQUEST = 'LOG_IN_REQUEST';
export const LOG_IN_SUCCESS = 'LOG_IN_SUCCESS';
export const LOG_IN_FAILURE = 'LOG_IN_FAILURE';

export const LOG_OUT_REQUEST = 'LOG_OUT_REQUEST';
export const LOG_OUT_SUCCESS = 'LOG_OUT_SUCCESS';
export const LOG_OUT_FAILURE = 'LOG_OUT_FAILURE';

export const LOAD_ME_REQUEST = 'LOAD_ME_REQUEST';
export const LOAD_ME_SUCCESS = 'LOAD_ME_SUCCESS';
export const LOAD_ME_FAILURE = 'LOAD_ME_FAILURE';

export const LOAD_USER_REQUEST = 'LOAD_USER_REQUEST';
export const LOAD_USER_SUCCESS = 'LOAD_USER_SUCCESS';
export const LOAD_USER_FAILURE = 'LOAD_USER_FAILURE';

export const initialState = {
  me: null,
  meChecked: false,
  users: [],
  isLoading: false,
  logOutDone: false,
  error: null,
};

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case LOG_IN_REQUEST:
    case LOG_OUT_REQUEST:
    case LOAD_USER_REQUEST:
      return { ...state, isLoading: true, error: null };
    case LOAD_ME_REQUEST:
      return { ...state, error: null };
    case LOG_IN_SUCCESS:
      return { ...state, isLoading: false, me: action.data, logOutDone: false };
    case LOG_OUT_SUCCESS:
      return {
        ...state,
        isLoading: false,
        me: null,
        users: [],
        logOutDone: true,
      };
    case LOAD_ME_SUCCESS:
      return { ...state, me: action.data, meChecked: true, logOutDone: false };
    case LOAD_ME_FAILURE:
      return { ...state, me: null, meChecked: true };
    case LOAD_USER_SUCCESS:
      return { ...state, isLoading: false, users: action.data };
    case LOG_IN_FAILURE:
    case LOG_OUT_FAILURE:
    case LOAD_USER_FAILURE:
      return { ...state, isLoading: false, error: action.error };
    default:
      return state;
  }
};

export default reducer;
