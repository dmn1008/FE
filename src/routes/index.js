import HomePage from '../pages/HomePage/HomePage';
import JobDetailPage from '../pages/JobDetailPage/JobDetailPage';
import PostJobPage from '../pages/PostJobPage/PostJobPage';
import NotFoundPage from '../pages/NotFoundPage/NotFoundPage';
import LoginPage from '../pages/LoginPage/LoginPage';
import Signup from '../pages/Signup/Signup';

export const routes = [
    {
        path: '/',
        page: HomePage,
        ishowHeader: true
    },
    {
        path: '/jobs/:id',
        page: JobDetailPage,
        ishowHeader: true
    },
    {
        path: '/post',
        page: PostJobPage,
        ishowHeader: true
    },
    {
        path: '*',
        page: NotFoundPage
    },
    {
        path: '/login',
        page: LoginPage,
        ishowHeader: false
    },
    {
        path: '/signup',
        page: Signup,
        ishowHeader: false
    },
];
