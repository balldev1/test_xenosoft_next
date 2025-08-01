"use client";

import { useState } from "react";
import dynamic from "next/dynamic";

import axios from "axios";
import Cookies from "js-cookie";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

const ChartCard = dynamic(() => import("./chart-card"), {
  ssr: false,
  loading: () => <p>Loading charts...</p>,
});

// สี pie chart
const COLORS = ["#4ade80", "#f87171"];

type Quote = {
  _id: string;
  text: string;
  author: string;
  upvotes: number;
  downvotes: number;
};

type QuotesResponse = {
  data: Quote[];
  totalPages: any;
};

export const SearchCard = () => {
  const API_URL = process.env.NEXT_PUBLIC_APP_API || "";
  const queryClient = useQueryClient();

  const [searchTermInput, setSearchTermInput] = useState("");
  const [filterInput, setFilterInput] = useState<"voted" | "not_voted" | "">(
    ""
  );
  const [sortByInput, setSortByInput] = useState<
    "upvotes" | "downvotes" | "createdAt"
  >("upvotes");
  const [orderInput, setOrderInput] = useState<"asc" | "desc">("desc");
  const [pageInput, setPageInput] = useState(1);
  const [limitInput, setLimitInput] = useState(10);

  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState<"voted" | "not_voted" | undefined>(
    undefined
  );
  const [sortBy, setSortBy] = useState<"upvotes" | "downvotes" | "createdAt">(
    "upvotes"
  );
  const [order, setOrder] = useState<"asc" | "desc">("desc");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  const [editingQuoteId, setEditingQuoteId] = useState<string | null>(null);
  const [editText, setEditText] = useState("");
  const [editAuthor, setEditAuthor] = useState("");

  const { data, isLoading, error } = useQuery<QuotesResponse>({
    queryKey: ["quotes", { searchTerm, filter, sortBy, order, page, limit }],
    queryFn: async () => {
      const res = await axios.get(`${API_URL}/api/quotes`, {
        withCredentials: true,
        params: {
          search: searchTerm || undefined,
          filter,
          sortBy,
          order,
          page,
          limit,
        },
      });
      return res.data;
    },
    staleTime: 5 * 60 * 1000,
  });

  const handleSearch = () => {
    setSearchTerm(searchTermInput);
    setFilter(filterInput === "" ? undefined : filterInput);
    setSortBy(sortByInput);
    setOrder(orderInput);
    setPage(pageInput);
    setLimit(limitInput);
  };

  const voteMutation = useMutation({
    mutationFn: async ({
      id,
      type,
    }: {
      id: string;
      type: "upvote" | "downvote";
    }) => {
      await axios.patch(`${API_URL}/api/quotes/${id}/${type}`, null, {
        withCredentials: true,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["quotes"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await axios.delete(`${API_URL}/api/quotes/${id}`, {
        withCredentials: true,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["quotes"] });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async () => {
      const token = Cookies.get("jwt");
      await axios.patch(
        `${API_URL}/api/quotes/${editingQuoteId}`,
        { text: editText, author: editAuthor },
        {
          withCredentials: true,
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
    },
    onSuccess: () => {
      cancelEditing();
      queryClient.invalidateQueries({ queryKey: ["quotes"] });
    },
  });

  const startEditing = (q: Quote) => {
    setEditingQuoteId(q._id);
    setEditText(q.text);
    setEditAuthor(q.author);
  };

  const cancelEditing = () => {
    setEditingQuoteId(null);
    setEditText("");
    setEditAuthor("");
  };

  const saveEdit = () => {
    if (editingQuoteId) {
      updateMutation.mutate();
    }
  };

  return (
    <div className="p-5">
      {/* chart */}
      <h2 className="text-xl font-bold text-black mb-4">Quote Votes Charts</h2>
      {data?.data && data.data.length > 0 && <ChartCard quotes={data.data} />}
      {/* Search */}
      <div className="flex gap-5 items-center mt-5">
        <input
          placeholder="Search quotes"
          value={searchTermInput}
          onChange={(e) => setSearchTermInput(e.target.value)}
          className="block p-2 shadow shadow-zinc-400  rounded text-black w-full"
        />
        <select
          value={filterInput}
          onChange={(e) => setFilterInput(e.target.value as any)}
          className="block p-2 shadow shadow-zinc-400  rounded text-black w-full"
        >
          <option value="">All votes</option>
          <option value="voted">Voted</option>
          <option value="not_voted">Not Voted</option>
        </select>
        <select
          value={sortByInput}
          onChange={(e) => setSortByInput(e.target.value as any)}
          className="block p-2 shadow shadow-zinc-400  rounded text-black w-full"
        >
          <option value="upvotes">Sort by Upvotes</option>
          <option value="downvotes">Sort by Downvotes</option>
          <option value="createdAt">Sort by CreatedAt</option>
        </select>
        <select
          value={orderInput}
          onChange={(e) => setOrderInput(e.target.value as any)}
          className="block p-2 shadow shadow-zinc-400  rounded text-black w-full"
        >
          <option value="desc">Descending</option>
          <option value="asc">Ascending</option>
        </select>
        <button
          onClick={handleSearch}
          className="ml-4 bg-blue-600 px-4 py-2 rounded hover:opacity-80 text-white"
        >
          Search
        </button>
      </div>
      {/* prev next */}
      <div className="flex gap-2 my-5 w-full   items-center justify-center">
        <button
          disabled={pageInput === 1}
          onClick={() => setPageInput(pageInput - 1)}
          className="bg-gray-600 px-3 py-1 rounded disabled:opacity-50"
        >
          Prev
        </button>
        <span className="px-3 py-1 text-black">
          {pageInput} / {data?.totalPages || 1}
        </span>
        <button
          disabled={pageInput === data?.totalPages || data?.totalPages === 0}
          onClick={() => setPageInput(pageInput + 1)}
          className="bg-gray-600 px-3 py-1 rounded disabled:opacity-50"
        >
          Next
        </button>
        <select
          value={limitInput}
          onChange={(e) => setLimitInput(Number(e.target.value))}
          className="block p-2 rounded text-black "
        >
          {[5, 10, 20, 50].map((n) => (
            <option key={n} value={n}>
              {n} / page
            </option>
          ))}
        </select>
      </div>
      {/* List */}
      <div className=" gap-5  px-20 grid grid-cols-3">
        {isLoading ? (
          <p className="text-black">Loading...</p>
        ) : data?.data?.length === 0 ? (
          <p className="text-black text-center">ไม่พบข้อมูลที่ค้นหา</p>
        ) : (
          data?.data?.map((q: Quote) => (
            <div
              key={q._id}
              className="bg-zinc-800 text-white p-4 rounded shadow"
            >
              {editingQuoteId === q._id ? (
                <>
                  Text
                  <input
                    className="block p-2 text-black bg-white rounded  w-full mb-2"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                  />
                  Author
                  <input
                    className="block p-2 text-black bg-white rounded  w-full mb-2"
                    value={editAuthor}
                    onChange={(e) => setEditAuthor(e.target.value)}
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={saveEdit}
                      className="bg-green-600 px-3 py-1 rounded text-white hover:opacity-80"
                    >
                      Save
                    </button>
                    <button
                      onClick={cancelEditing}
                      className="bg-gray-600 px-3 py-1 rounded text-white hover:opacity-80"
                    >
                      Cancel
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <p className="text-lg text-white">“{q.text}”</p>
                  <p className="text-sm text-gray-400 mb-2">— {q.author}</p>
                  <div className="flex gap-4">
                    <button
                      className="bg-blue-600 px-3 py-1 rounded"
                      onClick={() =>
                        voteMutation.mutate({ id: q._id, type: "upvote" })
                      }
                    >
                      👍 {q.upvotes}
                    </button>
                    <button
                      className="bg-red-600 px-3 py-1 rounded"
                      onClick={() =>
                        voteMutation.mutate({ id: q._id, type: "downvote" })
                      }
                    >
                      👎 {q.downvotes}
                    </button>
                    <button
                      className="bg-gray-600 px-3 py-1 rounded"
                      onClick={() => {
                        if (
                          confirm("Are you sure you want to delete this quote?")
                        ) {
                          deleteMutation.mutate(q._id);
                        }
                      }}
                    >
                      🗑️ Delete
                    </button>
                    <button
                      className="bg-yellow-600 px-3 py-1 rounded"
                      onClick={() => startEditing(q)}
                    >
                      ✏️ Edit
                    </button>
                  </div>
                </>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};
