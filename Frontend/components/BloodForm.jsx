import React from 'react'
import { useForm } from 'react-hook-form'

const BloodForm = ({fetchRecords}) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm()

  const onSubmit = async (data) => {
    try {
        const res = await fetch("http://localhost:4000/blood", {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify(data)
      })
      await res.json()
      fetchRecords()
      reset()
    }
    catch(error) { 
      console.error("Error: " + error)
    }
  }

  return (
    <div className=' bg-gray-100 flex items-center justify-center p-4'>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className='bg-white shadow-lg rounded-xl w-full max-w-[400px] p-8 space-y-4'
      >
        <h2 className='text-2xl font-semibold text-center text-red-600'>Blood Donor Form</h2>

        <div>
          <label className='text-sm font-medium text-gray-700 block mb-1'>Name</label>
          <input
            {...register("name", { required: "Name is required" })}
            type="text"
            className='w-full border border-gray-300 rounded-md px-3 py-1 focus:outline-none focus:ring-2 focus:ring-red-400'
          />
          {errors.name && <div className='text-red-500 text-sm mt-1'>{errors.name.message}</div>}
        </div>

        <div>
          <label className='text-sm font-medium text-gray-700 block mb-1'>Age</label>
          <input
            {...register("age", { required: "Age is required" })}
            type="number"
            className='w-full border border-gray-300 rounded-md px-3 py-1 focus:outline-none focus:ring-2 focus:ring-red-400'
          />
          {errors.age && <div className='text-red-500 text-sm mt-1'>{errors.age.message}</div>}
        </div>

        <div>
          <label className='text-sm font-medium text-gray-700 block mb-1'>Blood Group</label>
          <input
            {...register("blood_group", { required: "Blood Group is required" })}
            type="text"
            placeholder="e.g. A+, O-, B+"
            className='w-full border border-gray-300 rounded-md px-3 py-1 focus:outline-none focus:ring-2 focus:ring-red-400'
          />
          {errors.blood_group && <div className='text-red-500 text-sm mt-1'>{errors.blood_group.message}</div>}
        </div>

        <div>
          <label className='text-sm font-medium text-gray-700 block mb-1'>Location</label>
          <input
            {...register("location", { required: "Location is required" })}
            type="text"
            className='w-full border border-gray-300 rounded-md px-3 py-1 focus:outline-none focus:ring-2 focus:ring-red-400'
          />
          {errors.location && <div className='text-red-500 text-sm mt-1'>{errors.location.message}</div>}
        </div>

        <div>
          <label className='text-sm font-medium text-gray-700 block mb-1'>Phone</label>
          <input
            {...register("phone", { required: "Phone is required" })}
            type="text"
            className='w-full border border-gray-300 rounded-md px-3 py-1 focus:outline-none focus:ring-2 focus:ring-red-400'
          />
          {errors.phone && <div className='text-red-500 text-sm mt-1'>{errors.phone.message}</div>}
        </div>

        <button
          type="submit"
          className='mx-auto px-2 block bg-red-600 text-white py-2 rounded-md font-semibold hover:bg-red-700 transition'
        >
          Add Blood Donor
        </button>
      </form>
    </div>
  )
}

export default BloodForm
