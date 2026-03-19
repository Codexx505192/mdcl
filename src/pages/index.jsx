import Header from "@/widjets/header";
import Link from "next/link";

export default function Home() {
  return (
    <>
   <main>
     <section>
      <div className="container">
       <Header/>

       <div className="banner">
        <div className="left_banner">
          <p className="txt2">
            The best <span className="sp2">medical equipment</span>
          </p>

          <p className="txt3">
            Sed ut perspiciatis, unde omnis iste natus error sit voluptatem accusantium <br />
             doloremque laudantium, totam rem aperiam eaque ipsa.
          </p>

          <button className="btn2">
            <Link href="#" className="lnk3">
            перейти в каталог
            </Link>
          </button>
        </div>

        <div className="right_banner">
          <img src="./img/comp.png" alt="" />
        </div>
       </div>
      </div>
    </section>

    <section>
    <div className="container">
      <div className="duis_block">
        <div className="lm">
          <div className="lm_lft">
            <p className="txt4">
              Duis autem vel
            </p>

            <p className="txt5">
              Lorem ipsum dolor sit amet, consect <br />
               adipiscing elit. Eum iriure!
            </p>

            <button className="btn3">
              <Link href="#" className="lnk4">
              в каталог
              </Link>
            </button>
          </div>


          <div className="lm_rght">
            <img src="./img/lm_r.png" alt="" />
          </div>
        </div>

         <div className="lm">
          <div className="lm_lft">
            <p className="txt4">
              Duis autem vel
            </p>

            <p className="txt5">
              Lorem ipsum dolor sit amet, consect <br />
               adipiscing elit. Eum iriure!
            </p>

            <button className="btn3">
              <Link href="#" className="lnk4">
              в каталог
              </Link>
            </button>
          </div>


          <div className="lm_rght">
            <img src="./img/lm_r.png" alt="" />
          </div>
        </div>

         <div className="lm">
          <div className="lm_lft">
            <p className="txt4">
              Duis autem vel
            </p>

            <p className="txt5">
              Lorem ipsum dolor sit amet, consect <br />
               adipiscing elit. Eum iriure!
            </p>

            <button className="btn3">
              <Link href="#" className="lnk4">
              в каталог
              </Link>
            </button>
          </div>


          <div className="lm_rght">
            <img src="./img/lm_r.png" alt="" />
          </div>
        </div>

         <div className="lm">
          <div className="lm_lft">
            <p className="txt4">
              Duis autem vel
            </p>

            <p className="txt5">
              Lorem ipsum dolor sit amet, consect <br />
               adipiscing elit. Eum iriure!
            </p>

            <button className="btn3">
              <Link href="#" className="lnk4">
              в каталог
              </Link>
            </button>
          </div>


          <div className="lm_rght">
            <img src="./img/lm_r.png" alt="" />
          </div>
        </div>
      </div>
    </div>
    </section>

    <section>
      <div className="container">
       <div className="about_the_company_block">
        <div className="about_left">
          <img src="./img/about.png" alt="" />
        </div>

        <div className="about_right">
          <div className="about_txt">
            <p className="txt6">О Компании</p>

            <p className="txt7">
              Quam adipisci velit, sed quia numquam <br />
               eius modi tempora incidunt!
            </p>

            <p className="txt8">
              Sed ut perspiciatis, unde omnis iste natus error sit voluptatem <br />
               accusantium doloremque laudantium, totam rem aperiam eaque ipsa, <br />
                quae ab illo inventore veritatis et quasi architecto beatae vitae dicta <br />
                 sunt, explicabo. nemo enim ipsam voluptatem, quia voluptas sit, <br />
                  aspernatur aut odit aut fugit, sed quia est, qui dolorem ipsum.
            </p>

            <button className="btn4">
              <Link href="#" className="lnk5" >
              Узнать больше
              </Link>
            </button>
          </div>
        </div>
       </div>
      </div>
    </section>

    <section>
      <div className="container">
        <div className="manufacturers_block">
           <div className="t_top">
            <p  className="txt9">Производители</p>
           </div>

           <div className="m_grid">
           <div className="cmp">
            <img src="./img/labore.png" alt="" />
           </div>
           <div className="cmp">
            <img src="./img/labore.png" alt="" />
           </div>
           <div className="cmp">
            <img src="./img/labore.png" alt="" />
           </div>
           <div className="cmp">
            <img src="./img/labore.png" alt="" />
           </div>
           <div className="cmp">
            <img src="./img/labore.png" alt="" />
           </div>
           <div className="cmp">
            <img src="./img/labore.png" alt="" />
           </div>
           </div>
        </div>
      </div>
    </section>

    <section>
      <div className="container">
        <div className="products_block">
          <p className="txt10">Продукция</p>

          <div className="products_grid">
           <div className="product">
            <div className="top_pr">
              <div className="pt">
                <img src="./img/apparaturs.png" alt="" />
              </div>
            </div>

            <div className="bottom_pr">
             <p className="txt11">Производитель</p>

             <p className="txt12">
              Аппарат электрохирургический <br />
               ЭХВЧ-300-01-«АКСИ»
             </p>
            </div>
           </div>

           <div className="product">
            <div className="top_pr">
              <div className="pt">
                <img src="./img/apparaturs.png" alt="" />
              </div>
            </div>

            <div className="bottom_pr">
             <p className="txt11">Производитель</p>

             <p className="txt12">
              Аппарат электрохирургический <br />
               ЭХВЧ-300-01-«АКСИ»
             </p>
            </div>
           </div>

           <div className="product">
            <div className="top_pr">
              <div className="pt">
                <img src="./img/apparaturs.png" alt="" />
              </div>
            </div>

            <div className="bottom_pr">
             <p className="txt11">Производитель</p>

             <p className="txt12">
              Аппарат электрохирургический <br />
               ЭХВЧ-300-01-«АКСИ»
             </p>
            </div>
           </div>

           <div className="product">
            <div className="top_pr">
              <div className="pt">
                <img src="./img/apparaturs.png" alt="" />
              </div>
            </div>

            <div className="bottom_pr">
             <p className="txt11">Производитель</p>

             <p className="txt12">
              Аппарат электрохирургический <br />
               ЭХВЧ-300-01-«АКСИ»
             </p>
            </div>
           </div>

           
          </div>

          <button className="btn5">
            <Link href="#" className="lnk6">
            подробнее
            </Link>
          </button>
        </div>
      </div>
    </section>

    <section>
      <div className="container">
       <form>
         <footer>
          <div className="top__footer">
            <div className="lft_f">
              <p className="txt14">LOGO</p>

              <p className="txt15">
                Lorem ipsum dolor sit amet, consectetur <br />
                 adipisicing elit, sed do eiusmod tempor <br />
                  incididunt.
              </p>

              <div className="app">
                <div className="p">
                  <img src="./img/Twitter.png" alt="" />
                </div>
                <div className="p">
                  <img src="./img/Twitter.png" alt="" />
                </div>
                <div className="p">
                  <img src="./img/Twitter.png" alt="" />
                </div>
              </div>
            </div>

            <div className="inf_centr">
              <div className="inf__itm">
                 <p className="txt16">ПРОДУКЦИЯ</p>

                 <ul className="ul1">
                  <li className="li1">
                    <Link href="#" className="lnk7">
                    Lorem ipsum
                    </Link>
                  </li>
                  <li className="li1">
                    <Link href="#" className="lnk7">
                    Lorem ipsum
                    </Link>
                  </li>
                  <li className="li1">
                    <Link href="#" className="lnk7">
                    Lorem ipsum
                    </Link>
                  </li>
                 </ul>
              </div>

              <div className="inf__itm">
                 <p className="txt16">Информация</p>

                 <ul className="ul1">
                  <li className="li1">
                    <Link href="#" className="lnk7">
                     О Компании
                    </Link>
                  </li>
                  <li className="li1">
                    <Link href="#" className="lnk7">
                    Статьи
                    </Link>
                  </li>
                  <li className="li1">
                    <Link href="#" className="lnk7">
                    Контакты
                    </Link>
                  </li>
                 </ul>
              </div>



              <div className="inf__itm">
                 <p className="txt16">КОНТАКТЫ</p>

                 <ul className="ul1">
                  <li className="li1">
                    <Link href="#" className="lnk7">
                    info@form.com 
                    </Link>
                  </li>
                  <li className="li1">
                    <Link href="#" className="lnk7">
                    882-587-3025 
                    </Link>
                  </li>
                  <li className="li1">
                    <Link href="#" className="lnk7">
                    6116 Willa River Suite 610 
                    </Link>
                  </li>
                 </ul>
              </div>
            </div>

            <div className="footer__email">
              <p className="txt17">ПОДПИСАТЬСЯ НА НОВОСТИ</p>
              <p className="txt18">Duis autem vel eum</p>

              <div className="btn__block">
                 <div className="eml">
                  <p className="txt19">email</p>
                 </div>

                <button className="btn6">
                  <Link href="#" className="lnk8">
                  подписаться
                  </Link>
                </button>
              </div>
            </div>
          </div>

          <div className="bottom_footer">
            <p className="txt13">Duis autem vel eum</p>
            
            <div className="txt20">
              ©2021 - Form | All right reserved
            </div>
          </div>
        </footer>
       </form>
      </div>
    </section>
   </main>
    </>
  );
}
