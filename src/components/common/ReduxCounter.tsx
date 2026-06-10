"use client";

import { increment, decrement } from "@/store/slices/counterSlice";
import { useAppDispatch, useAppSelector } from "@/hooks/redux";

export default function ReduxCounter() {
  const dispatch = useAppDispatch();

  const count = useAppSelector(
    (state) => state.counter.count
  );

  return (
    <div className="p-10">
      <h1 className="text-4xl font-bold">{count}</h1>

      <div className="flex gap-4 mt-5">
        <button
          onClick={() => dispatch(increment())}
          className="bg-black text-white px-4 py-2 rounded"
        >
          Increment
        </button>

        <button
          onClick={() => dispatch(decrement())}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Decrement
        </button>
      </div>
    </div>
  );
}
