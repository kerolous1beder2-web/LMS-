import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export type Course = {
  _id: string;
  title: string;
  info: string;
  author: string;
  payOptions: string;
  oneTimeEnrolled: string[]; // assuming it's an array of user IDs
  weeks?: number; // optional if not always present
  price: number;
  image: string;
  department: 'science' | 'arts' | 'both';
  hidden: boolean;
  createdAt?: string;
  updatedAt?: string;
};

type CoursesState = {
  loading: boolean;
  error: string | null;
  courses: Course[];
};

const initialState: CoursesState = {
  loading: false,
  error: null,
  courses: [],
};

type CoursesResponse = {
  success: boolean;
  data: Course[];
  message?: string;
};

export const getCourses = createAsyncThunk(
  'courses/fetch',
  async (stage: string) => {
    const userData = localStorage.getItem('userData');
    const token = userData ? JSON.parse(userData).token : null;

    const res = await fetch(`http://localhost:3000/courses?stage=${stage}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });

    const result: CoursesResponse = await res.json();

    if (!res.ok || !result.success) {
      throw new Error(result.message || 'فشل في جلب الكورسات');
    }

    return result.data;
  }
);

const coursesSlice = createSlice({
  name: 'courses',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getCourses.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getCourses.fulfilled, (state, action) => {
        state.loading = false;
        state.courses = action.payload;
      })
      .addCase(getCourses.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'فشل في تحميل الكورسات';
      });
  },
});

export default coursesSlice.reducer;
