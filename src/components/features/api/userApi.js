import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const userApi = createApi({
  reducerPath: 'userApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:5000' }),
  
  
  tagTypes: ['User'], 

  endpoints: (builder) => ({
    getUsers: builder.query({
      query: () => '/users',
      providesTags: ['User'],
    }),

    registerUser: builder.mutation({
      query: (userData) => ({
        url: '/users',
        method: 'POST',
        body: {
          ...userData,
          plan: "free",
          createdAt: new Date().toISOString()
        }
      }),
      invalidatesTags: ['User'],
    }),

    loginUser: builder.mutation({
      query: ({ email, password }) => ({
        url: `/users?email=${email}&password=${password}`,
        method: 'GET',
      }),
    }),

    deleteUser: builder.mutation({
      query: (id) => ({
        url: `/users/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['User'],
    }),

    updateUser: builder.mutation({
      query: ({ id, ...patch }) => ({
        url: `/users/${id}`,
        method: 'PATCH',
        body: patch,
      }),
      invalidatesTags: ['User'],
    }),
  }),
});

export const { 
  useGetUsersQuery, 
  useRegisterUserMutation, 
  useLoginUserMutation, 
  useDeleteUserMutation,
  useUpdateUserMutation 
} = userApi;