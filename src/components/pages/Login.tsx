import { Button } from '@mui/material';
import type { FieldValues } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { verifyToken } from '../../lib/verifyToken';
import { useLoginMutation } from '../../redux/features/auth/authApi';
import { setUser, type TUser } from '../../redux/features/auth/authSlice';
import { useAppDispatch } from '../../redux/hooks';
import Loader from '../../shared/Loader';
import ReusableForm from '../../shared/ReusableFrom';
import TextInput from '../utils/input-fields/TextInput';
import { useToast } from '../utils/tost-alert/ToastProvider';

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [login, { isLoading }] = useLoginMutation();
  const { showToast } = useToast();

  if (isLoading) return <Loader />;

  const onSubmit = async (values: FieldValues) => {
    try {
      const res = await login(values).unwrap();
      const user = verifyToken(res?.data?.accessToken) as TUser;
      dispatch(setUser({ user: user, token: res?.data?.accessToken }));
      navigate('/overview', { replace: true });

      showToast({
        message: 'Login successful!',
        type: 'success',
        duration: 2000,
        position: {
          vertical: 'top',
          horizontal: 'right',
        },
      });
    } catch {
      showToast({
        message: 'Login failed. Please check your credentials.',
        type: 'error',
        duration: 2000,
        position: {
          vertical: 'top',
          horizontal: 'right',
        },
      });
    }
  };

  const formValues = {
    emailOrPhone: 'superadmin@gmail.com',
    password: '123456',
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-200">
      <h1 className="text-2xl font-bold mb-4">
        Login with smart <span className="text-orange-400">shop</span>
      </h1>

      <div className="w-80 bg-white p-6 rounded shadow">
        <ReusableForm onSubmit={onSubmit} defaultValues={formValues}>
          <TextInput
            name="emailOrPhone"
            label="Email or phone"
            type="text"
            variant="standard"
            placeholder="Enter your email or phone"
            required
          />
          <TextInput
            name="password"
            label="Password"
            type="password"
            variant="standard"
            placeholder="Enter your password"
            required
          />

          <Button
            type="submit"
            variant="contained"
            color="primary"
            sx={{
              width: '100%',
              marginTop: '8px',
              backgroundColor: '#FFA500',
              boxShadow: 'none',
              '&:hover': {
                backgroundColor: '#EF5350',
              },
            }}
          >
            Login
          </Button>
        </ReusableForm>
      </div>
    </div>
  );
};

export default Login;
