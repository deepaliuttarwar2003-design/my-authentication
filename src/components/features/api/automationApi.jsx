import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const automationApi = createApi({
  reducerPath: 'automationApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:5000' }),
  tagTypes: ['Automation'],
  endpoints: (builder) => ({
    getAutomations: builder.query({
      query: () => '/automations',
      providesTags: ['Automation'],
    }),
    

    addAutomation: builder.mutation({
      query: (newAuto) => ({
        url: '/automations',
        method: 'POST',
        body: {
          ...newAuto,
          userId: "1", 
          isActive: true, 
          createdAt: new Date().toISOString(),
        },
      }),
      invalidatesTags: ['Automation'],
    }),

    
    deleteAutomation: builder.mutation({
      query: (id) => ({
        url: `/automations/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Automation'],
    }),
  }),
});

export const { 
  useGetAutomationsQuery, 
  useAddAutomationMutation, 
  useDeleteAutomationMutation 
} = automationApi;