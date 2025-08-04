import AppRoutes from './routes';
const cors = require('cors');

function App() {
//   App.use(cors({ origin: 'http://localhost:3000', credentials: true }));
  return <AppRoutes />;
}

export default App;