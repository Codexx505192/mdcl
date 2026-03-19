import Link from "next/link";

export default function Header() {
    return(
        <header className="header">
        <div className="logo">
          <Link href="/" className="lnk">
          <img src="./img/logo.png" alt=""  className="logo"/>
          </Link>
        </div>


        <div className="left_header">
          <p className="txt1">Мы работаем: <span className="sp"> пн-вс 9:00 - 19:00 </span></p>

          <p className="txt1">Телефон: <span className="sp">+7 800 888 88 88</span></p>

          <button className="btn">
            <Link href="#" className="lnk2">
            Оставить заявку
            </Link>
          </button>

          <div className="menu">
            <img src="./img/menu.png" alt="" />
          </div>
        </div>
       </header>
    )
}