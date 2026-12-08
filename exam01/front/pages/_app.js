import 'bootstrap/dist/css/bootstrap.min.css';
import { useEffect } from 'react';
import { Provider, useDispatch } from 'react-redux';
import Layout from '../components/Layout';
import store from '../store/configureStore';
import { LOAD_ME_REQUEST } from '../reducers/user';
import '../styles/globals.css';

function SessionLoader({ children }) {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch({ type: LOAD_ME_REQUEST });
  }, [dispatch]);

  return children;
}

export default function App({ Component, pageProps }) {
  return (
    <Provider store={store}>
      <SessionLoader>
        <Layout>
          <Component {...pageProps} />
        </Layout>
      </SessionLoader>
    </Provider>
  );
}
