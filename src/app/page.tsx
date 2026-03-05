import { Container } from "@/components/Container";
import { Hero } from "@/components/Hero";
import { SectionTitle } from "@/components/SectionTitle";
import { RegisterInterestForm } from "@/components/RegisterInterestForm";

export default function Home() {
  return (
    <Container>
      <Hero />

      <SectionTitle
        idName="registration-section"
        preTitle="Register Interest"
        title="Register Your Interest Here"
      >
        Be on the waitlist
      </SectionTitle>
      <RegisterInterestForm />
    </Container>
  );
}
