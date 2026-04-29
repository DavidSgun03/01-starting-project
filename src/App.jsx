import { CORE_CONCEPTS, EXAMPLES } from './data';
import Header from './components/Header/Header';
import CoreConcept from './components/CoreConcepts/CoreConcept';
import TabButton from './components/TabButton/TabButton';
import { Component, useState } from 'react';

function App() {
  const [selectedTopic, setSelectedTopic] = useState();
  let tabContent = <p>please select a topic</p>;
  if(selectedTopic){
    tabContent = (
      <div id= "tab-content">
            <h3>{EXAMPLES[selectedTopic].title}</h3>
            <p>{EXAMPLES[selectedTopic].description}</p>
            <pre>
              <code>
              {EXAMPLES[selectedTopic].code}
              </code>
            </pre>
      </div>
    )
  }

  function handleSelect(selectedButton){
    setSelectedTopic(selectedButton);
    console.log(selectedTopic)
  }
    

  return (
    <div>
      <Header />
      <main>
       <CoreConceps />

        <Example />
      </main>
    </div>
  );
}

export default App;