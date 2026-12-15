import { useEffect } from "react"
import { useFetch } from "../../components/hooks/useApi"
import StaffTitle from "../../components/staff/staffTitle"
import { produceOrderService } from "../../services"
import type { ProduceOrder } from "../../interface/types"
import { Link} from "react-router-dom"


const StaffOrders = () => {

  const { data: orders, refetch: refetchOrders, loading: orderLoading } = useFetch<ProduceOrder[]>(produceOrderService.getAll)

  useEffect(() => {
    refetchOrders(null)
  }, [refetchOrders])


  if (!orders) return (
    <div className="space-y-6 mt-13">
      <StaffTitle
        title="Order Management"

      />
      <span className="block ml-2">No orders yet</span>
      <Link
        to="/staff/dashboad"
        className="inline-flex items-center text-leaf-600 hover:text-leaf-700 font-medium"
      >
        ← Back to dashboard
      </Link>
    </div>)

  return (
    <div className="space-y-6 mt-13">
      <StaffTitle
        title="Order Management"
        description="Manage customer orders"
      />
      {orders && orders?.map((order) => {
        return (
          <Link 
          to={`/staff/orders/details/${order.id}`}
          className="flex hover:bg-soil-200 rounded-lg border-b-1 border-soil-200 bg-soil-100 shadow-md flex-row gap-2 items-start">
            <div className="justify-center p-4 flex-1">
              <img src={order.produce_image}>
              </img>
            </div>
            <div className="flex-2 text-soil-500 p-4 flex flex-col gap-1">
              <span className="font-bold"
                dangerouslySetInnerHTML={{
                  __html: order.delivery_notes.split(' ').length > 20
                    ? order.delivery_notes.split(' ').slice(0, 20).join(' ') + '...'
                    : order.delivery_notes
                }}
              ></span>
              <span className="font-bold">{order.buyer_name}</span>
              <span>{order.buyer_phone}</span>
              <Link
                to={""}>{order.buyer_email}</Link>
            </div>
          </Link>
        )
      })}
      <div>

      </div>
    </div>
  )
}

export default StaffOrders
