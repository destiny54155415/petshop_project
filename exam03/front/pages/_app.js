import 'bootstrap/dist/css/bootstrap.min.css';
import { Provider } from 'react-redux';
import Layout from '../components/Layout';
import store from '../store/configureStore';
import '../styles/globals.css';

export default function App({ Component, pageProps }) {
  return (
    <Provider store={store}>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </Provider>
  );
}
