import {
  FaCalendarCheck,
  FaIndustry,
  FaUsers,
  FaBoxOpen
} from "react-icons/fa";

import {
  CalendarDays,
  Factory,
  UsersRound,
  PackageOpen
} from "lucide-react";

const Statistics = () => {
    return(
        <section id="Statistics" className="my-20">
            <div className="app-container">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-3 place-items-center">
                    <div className="flex gap-3 items-center">
                        <div><CalendarDays color="var(--color-green)" size={45}/></div>
                        <div className="flex flex-col">
                            <h3 className=" font-bold">20+</h3>
                            <div className="text-[var(--color-gray)]">سال تجربه</div>
                        </div>
                    </div>
                       <div className="flex gap-3 items-center">
                        <div><Factory color="var(--color-green)" size={45}/></div>
                        <div className="flex flex-col">
                            <h3 className=" font-bold">500+</h3>
                            <div className="text-[var(--color-gray)]">تن ظرفیت تولید</div>
                        </div>
                    </div>
                            <div className="flex gap-3 items-center">
                        <div><UsersRound color="var(--color-green)" size={45}/></div>
                        <div className="flex flex-col">
                            <h3 className=" font-bold">300+</h3>
                            <div className="text-[var(--color-gray)]">مشتری سازمانی</div>
                        </div>
                    </div>
                            <div className="flex gap-3 items-center">
                        <div><PackageOpen color="var(--color-green)" size={45}/></div>
                        <div className="flex flex-col">
                            <h3 className=" font-bold">50+</h3>
                            <div className="text-[var(--color-gray)]">نوع محصول</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
export default Statistics;