export const CHECK_EMAIL_REQUEST = 'CHECK_EMAIL_REQUEST';
export const CHECK_EMAIL_SUCCESS = 'CHECK_EMAIL_SUCCESS';
export const CHECK_EMAIL_FAILURE = 'CHECK_EMAIL_FAILURE';

export const initialState = {
  isChecking: false,
  checkedNickname: '',
  available: null,
  message: '',
  error: null,
};

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case CHECK_EMAIL_REQUEST:
      return { ...state, isChecking: true, error: null, message: '' };
    case CHECK_EMAIL_SUCCESS:
      return {
        ...state,
        isChecking: false,
        checkedNickname: action.nickname,
        available: action.data.available,
        message: action.data.message,
      };
    case CHECK_EMAIL_FAILURE:
      return {
        ...state,
        isChecking: false,
        available: null,
        message: '',
        error: action.error,
      };
    default:
      return state;
  }
};

export default reducer;
