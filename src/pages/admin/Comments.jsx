import React, { useEffect, useState } from 'react'
import { comments_data } from '../../assets/assets'
import CommentTableItem from './CommentTableItem'

const Comments = () => {
  const [comments, setComments] = useState([])
  const [filter, setFilter] = useState('NOT_APPROVED')

  useEffect(() => {
    setComments(comments_data)
  }, [])

  const filteredComments = comments.filter((comment) => {
    if (filter === 'APPROVED') return comment.isApproved === true
    if (filter === 'NOT_APPROVED') return comment.isApproved === false
    return true
  })

  return (
    <div className="flex-1 pt-5 px-5">
      {/* Filter buttons */}
      <div className="flex gap-4 mb-4">
        <button
          onClick={() => setFilter('APPROVED')}
          className={`px-4 py-2 border ${
            filter === 'APPROVED' && 'bg-primary text-white'
          }`}
        >
          Approved
        </button>

        <button
          onClick={() => setFilter('NOT_APPROVED')}
          className={`px-4 py-2 border ${
            filter === 'NOT_APPROVED' && 'bg-primary text-white'
          }`}
        >
          Not Approved
        </button>
      </div>

      {/* Table */}
      <table className="w-full border">
        <thead>
          <tr className="border-b">
            <th>BlogTitle & Comments</th>
            <th>Date</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredComments.map((comment) => (
            <CommentTableItem
              key={comment._id}
              comment={comment}
            />
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Comments
