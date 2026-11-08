import React from 'react'

const Welcome = () => {
  return (
    <div className=''>
      <div class="container ">
        <div class="row row-cols-3 fw-bold text-secondry ">
          <div class="col ">Column</div>
          <div class="col ">Column</div>
          <div class="col">Column</div>
          <div class="col">Column</div>
        </div>
      </div>
      
      <div class="example-container ">
  <div class="example-row">
    <div class="example-content-main">Main content</div>
    <div class="example-content-secondary">Secondary content</div>
  </div>
</div>

<div class="row align-items-end">
    <div class="col">
      One of three columns
    </div>
    <div class="col">
      One of three columns
    </div>
    <div class="col">
      One of three columns
    </div>
  </div>
  <div class="container overflow-hidden rounded">
  <div class="row gx-5">
    <div class="col">
     <div class="p-3 border bg-light">Custom column padding</div>
    </div>
    <div class="col">
      <div class="p-3 border bg-light">Custom column padding</div>
    </div>
  </div>
</div>

    </div>
  )
}

export default Welcome