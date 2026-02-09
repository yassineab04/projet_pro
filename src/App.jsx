import "./App.css";

// Composant Header

function Navb(){

  return(
      <div>
          <a>dqsdqsdqsdq</a>
          <p>aberak</p>
      

      </div>
  )


}



function Header() {
  return (
    <header className="header">
      <p>florenss</p>
    </header>
  );
}

function MainContent() {
  return (
      <p className="p" >Le service en ligne de la DES permet aux entreprises 
        françises de déclarer les prestations de services vendues
         à des États membres de l’UE. Il permet aussi de</p>
  );
}


// Composant principal App
function App() {
  return (
    <div >
      <Header />
      <MainContent/>
      <Navb />
    </div>
  );
}

export default App;
