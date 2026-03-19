import React from 'react'
import { useParams } from 'react-router-dom'

const CollectionDetails = () => {

    const params = useParams()
    console.log(params.collectionId)
  return (
    <div>
        <h1>{params.collectionId} Collection Details</h1>
    </div>
  )
}

export default CollectionDetails