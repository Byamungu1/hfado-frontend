import { useParams } from "react-router-dom"
import StaffTitle from "../../components/staff/staffTitle"
import { useFetch, useUpdate } from "../../components/hooks/useApi"
import { produceOrderService } from "../../services"
import { useEffect, useState } from "react"
import type { OrderStatus, ProduceOrder } from "../../interface/types"
import useHandleSubmit from "../../components/hooks/useHandleSubmit"

const OrderDetails = () => {
    const { id } = useParams()

    const [formData, setFormData] = useState({
        status: 'new' as OrderStatus,
    })

    const { data: order, refetch: fetchOrder, loading: orderLoading } = useFetch<ProduceOrder>(produceOrderService.getById)
    const { execute: updateOrder } = useUpdate(produceOrderService.update)

    // Initialize formData with current order status when order loads
    useEffect(() => {
        if (order) {
            setFormData({ status: order.status as OrderStatus })
        }
    }, [order])

    useEffect(() => {
        fetchOrder(id)
    }, [fetchOrder, id])

    const getPreparedFormData = () => {
        const dataToSend = new FormData()
        dataToSend.append('status', formData.status)
        dataToSend.append('id', id || '')

        return dataToSend
    }

    const getMarkDeliverdPreparedData = ()=>{
        const dataToSend = new FormData()

        dataToSend.append('status', 'delivered')
        dataToSend.append('id', id || '')

        return dataToSend
    }

    const { handleSubmit, isSubmitting } = useHandleSubmit(
        updateOrder,
        null,
        getPreparedFormData,
        true,
        fetchOrder
    )
    const { handleSubmit: handleMarkAsDelivered, isSubmitting: markDeliverdLoading } = useHandleSubmit(
        updateOrder,
        null,
        getMarkDeliverdPreparedData,
        true,
        fetchOrder
    )

    const canChangeStatus = order?.status === 'new'
    const canMarkDelivered = order?.status === 'confirmed'
    const isFinalStatus = order?.status === 'delivered' || order?.status === 'cancelled'

    return (
        <div className="space-y-6 mt-13">
            <StaffTitle
                title="Order Details"
                description="Manage your orders"
            />
            <div className="flex-col gap-2 sm:flex-row flex w-full">
                <div className="p-4 bg-soil-100 rounded-lg flex-1">
                    <img
                        src={order?.produce_image}
                        className="h-100 w-100 object-cover rounded-lg"
                        alt="Product"
                    />
                </div>
                <div className="flex-2 bg-soil-100 border-1 border-soil-200 rounded-lg shadow-md text-soil-600 flex flex-col text-xl p-4">
                    <span className="mb-3 flex-col flex gap-2 text-2xl py-2">
                        <span className="font-bold">
                            message
                        </span>
                        {order?.delivery_notes}
                    </span>
                    <span>
                        <span className="font-bold">Buyer: </span>{order?.buyer_name}
                    </span>
                    <span>
                        <span className="font-bold">Phone: </span>{order?.buyer_phone}
                    </span>
                    <span>
                        <span className="font-bold">Email: </span>{order?.buyer_email}
                    </span>
                    <span>
                        <span className="font-bold">Status: </span>{order?.status}
                    </span>
                    <span>
                        <span className="font-bold">Quantity: </span>{Number(order?.quantity)?.toFixed(0)}
                    </span>

                    <form onSubmit={handleSubmit} className="mt-5 flex items-center w-full justify-between gap-4">
                        {canChangeStatus && (
                            <div className="flex-1">
                                <label className="block text-sm font-medium text-soil-700 mb-2">
                                    Order Status Update
                                </label>
                                <select
                                    required
                                    value={formData.status}
                                    onChange={(e) => setFormData({ status: e.target.value as OrderStatus })}
                                    className="w-full px-4 py-2 border border-soil-300 rounded-lg focus:ring-2 focus:ring-leaf-500 focus:border-transparent outline-none"
                                >
                                    <option value="new">New</option>
                                    <option value="confirmed">Confirm Order</option>
                                    <option value="cancelled">Cancel Order</option>
                                </select>
                            </div>
                        )}

                        {canMarkDelivered && (
                            <button
                                type="button"
                                disabled={markDeliverdLoading}
                                onClick={handleMarkAsDelivered}
                                className="bg-aqua-200 text-sm border-1 border-aqua-400 py-1 md:py-3 px-2 md:px-5 rounded-lg md:text-base text-aqua-600 disabled:opacity-50">
                                {isSubmitting ? 'Processing...' : 'Mark as Delivered'}
                            </button>
                        )}

                        {canChangeStatus && (
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="bg-aqua-500 border-1 text-sm border-aqua-400 py-2 md:py-3 px-2 md:px-5 rounded-lg md:text-base text-soil-50 disabled:opacity-50">
                                {isSubmitting ? 'Saving...' : 'Save Changes'}
                            </button>
                        )}

                        {isFinalStatus && (
                            <span className="text-sm text-soil-500 italic">
                                Order is {order?.status === 'delivered' ? 'delivered' : 'cancelled'}
                            </span>
                        )}
                    </form>
                </div>
            </div>
        </div>
    )
}

export default OrderDetails