import React, { useState } from 'react';
import TabButton from './TabButton.jsx';
import { EXAMPLES } from '../data.jsx';
import Section from './Section.jsx';
import Tabs from './Tabs.jsx';

export default function Examples() {
      const [selectedTopic ,setSelectedTopic] = useState();
    
      function handleSelect(selectedButton) {
        setSelectedTopic(selectedButton);
        console.log(selectedTopic);
      }
      
      let tabContent = <p>Select a topic</p>;
      if(selectedTopic) {
        tabContent = 
          <div id="tab-content">
            <h3>{EXAMPLES[selectedTopic].title}</h3>
            <p>{EXAMPLES[selectedTopic].description}</p>
            <pre>
              <code>
                {EXAMPLES[selectedTopic].code}
              </code>
            </pre>
          </div>
        ;
      }
    
    return (
          <Section id="examples" title="Examples" >
            <Tabs buttons={
              <>
                <TabButton onClick={() => handleSelect('Components')} isSelected={selectedTopic === 'Components'}>Components</TabButton>
                <TabButton onClick={() => handleSelect('JSX')} isSelected={selectedTopic === 'JSX'}>JSX</TabButton>
                <TabButton onClick={() => handleSelect('Props')} isSelected={selectedTopic === 'Props'}>Props</TabButton>  
                <TabButton onClick={() => handleSelect('State')} isSelected={selectedTopic === 'State'}>State</TabButton>
              </>
            }>{tabContent}</Tabs>
          
    
        </Section>
  
    );
}