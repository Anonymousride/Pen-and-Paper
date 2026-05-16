import React from 'react'

const DeliveryInfo = () => {
  return (
    <div className='h-40 bg-gray-200 flex items-center justify-evenly gap-3 px-15'>
        <div className='h-35 w-110 flex gap-15 items-center justify-center'>
            <div className='lft'>
                <i className='ri-truck-line text-6xl'></i>
            </div>
            <div className='rght'>
                <h1 className='text-2xl'>Free Shipping</h1>
                <span>Order above $50</span>
            </div>
        </div>
        <div className='h-35 w-110 flex gap-15 items-center justify-center'>
            <div className='lft'>
                <i class="ri-refund-2-fill text-6xl"></i>
            </div>
            <div className='rght'>
                <h1 className='text-2xl'>Easy Returns</h1>
                <span>30 days return policy</span>
            </div>
        </div>
        <div className='h-35 w-110 flex gap-15 items-center justify-center'>
            <div className='lft'>
                <i class="ri-shield-line text-6xl"></i>
            </div>
            <div className='rght'>
                <h1 className='text-2xl'>Secure Payments</h1>
                <span>100% secure checkout</span>
            </div>
        </div>
        <div className='h-35 w-110 flex gap-15 items-center justify-center'>
            <div className='lft'>
                <i class="ri-customer-service-line text-6xl"></i>
            </div>
            <div className='rght'>
                <h1 className='text-2xl'>24/7 Support</h1>
                <span>We're here to help</span>
            </div>
        </div>
    </div>
  )
}

export default DeliveryInfo
