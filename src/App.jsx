import {
  Hero,
  Footer,
  PopularProducts,
  Services,
  SpecialOffer,
  Subscribe,
  SuperQuality,
  CustomerReviews,
} from "./sections";
import Nav from "./components/Nav";

const App = () => (
  <main className="relative">
    <Nav />
    <section className="xl:padding-l wide:padding-r padding-b">
      <Hero />
    </section>
    <section className="padding">
      <PopularProducts />
    </section>
    <section className="padding">
      <SuperQuality />
    </section>
    <section className="padding-x py-10">
      <Services />
    </section>
    <section className="padding ">
      <SpecialOffer />
    </section>
    <section className="padding bg-pale-blue ">
      <CustomerReviews />
    </section>
    <section className="padding-x sm:py-32 p-16 w-full ">
      <Subscribe />
    </section>
    <section className="padding-x padding-t pb-8 bg-black  ">
      <Footer />
    </section>
  </main>
);
export default App;

{
  /* <main className="p-5">
        <h1 className="text-center text-lg text-green-400">Hello world</h1>

        <div className="w-full h-10 bg-violet-200 border-2 border-violet-600 rounded-md my-4 p-2 ">
          <p className="font-mono text-center font-extrabold ">A div</p>
        </div>

        

        <div className="fixed w-10 h-10 bg-red-500 top-0 "></div>

        <div className="flex justify-between space-x-6">
          <div className="h-16 w-16 rounded-full bg-blue-500"></div>
          <div className="h-16 w-16 rounded-full bg-blue-500"></div>
          <div className="h-16 w-16 rounded-full bg-blue-500"></div>
        </div>

        <div className="grid grid-cols-5 gap-2 mt-3">
          <div className="bg-violet-500 h-12"></div>
          <div className="bg-violet-500 h-12"></div>
          <div className="bg-violet-500 h-12"></div>
          <div className="bg-violet-500 h-12"></div>
          <div className="bg-violet-500 h-12"></div>
        </div>

       
        <div className="md:block hidden">
          <p>i will appear device resolutions {">"} 768px </p>
        </div>
        <div className="max-md:block hidden">
          <p>i will appear device resolutions {"<"} 768px </p>
        </div>

        <button className="my-2 rounded-lg bg-blue-300 px-4 py-2 text-white hover:bg-blue-700 focus:outline-none focus:ring focus:ring-blue-300 active:bg-blue-800">
          click me
        </button>

        <ul className="my-4 space-y-3">
          <li className="bg-white p-2 first:bg-yellow-300 ">item 1</li>
          <li className="bg-white p-2 first:bg-yellow-300 odd:bg-blue-300 even:bg-green-200 ">
            item 1
          </li>
          <li className="bg-white p-2 first:bg-yellow-300 odd:bg-blue-300 even:bg-green-200 ">
            item 1
          </li>
          <li className="bg-white p-2 first:bg-yellow-300 odd:bg-blue-300 even:bg-green-200 ">
            item 1
          </li>
          <li className="bg-white p-2 first:bg-yellow-300 odd:bg-blue-300 even:bg-green-200 ">
            item 1
          </li>
          <li className="bg-white p-2 first:bg-yellow-300 odd:bg-blue-300 even:bg-green-200 ">
            item 1
          </li>
        </ul>

        

        <div className="card">
          <h3 className="text-base font-medium tracking-tight text-slate-900">
            This is a text element
          </h3>
          <p className="mt-2 text-sm text-slate-500 ">
            this is an even longer text element
          </p>
          <button
            id="toggleDark"
            className="text-blue-900 px-8 py-2 text-sm font-medium mt-3 bg-blue-100 rounded-md"
            // onClick={document.body.classList.toggle("dark")}
          >
            Toggle Dark Mode
          </button>
        </div>
       
        <p className="text-2xl text-chestnut bg-[#000] ">Chest nut color</p>
      </main> */
}
