import Footer from './component/Footer';
import Navbar from './component/Navbar';
import FormPreview from './Pages/FormPreview';

function App() {
  return (
    <div className='d-flex flex-column min-vh-100 text-light' style={{ fontFamily: "cursive" }}>
      <Navbar />
      <main className="flex-grow-1">
        <FormPreview />
      </main>
      <Footer />
    </div>
  )
}

export default App
