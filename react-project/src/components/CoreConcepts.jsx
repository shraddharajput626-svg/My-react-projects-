import { CORE_CONCEPTS } from '../data.jsx';
import CoreConcept from './CoreConcept.jsx';

export default function CoreConcepts() {
  return (
            <section id="core-concepts">
              <h2>Core Concepts</h2>
              <ul>
                {CORE_CONCEPTS.map((concept) => (<CoreConcept key={concept.title} {...concept} />))}
                {/* {CORE_CONCEPTS.map((concept, index) => (
                  <CoreConcept
                    key={index}
                    title={concept.title}
                    description={concept.description}
                    image={concept.image}
                  />
                ))} */}
              </ul>          
            </section> 
  );
}