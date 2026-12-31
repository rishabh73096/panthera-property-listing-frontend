import MotionReveal from '@/components/common/MotionReveal';
import SectionHeading from '@/components/common/SectionHeading';
import EnquiryForm from '@/components/properties/EnquiryForm';

interface ContactAdvisorySectionProps {
  id?: string;
}

export default function ContactAdvisorySection({
  id = 'contact-form',
}: ContactAdvisorySectionProps) {
  return (
    <section
      id={id}
      className="border-t border-[#ebe9e3] bg-[#faf9f6] py-12 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:items-start lg:gap-10">
          <MotionReveal direction="left" className="min-w-0">
            <SectionHeading
              title="Schedule a Private Viewing or Enquiry"
              description="Have a question about one of our featured residences or want to arrange a guided site visit? Select a property and send your details to our advisory team."
            />

            <div className="mt-6 space-y-2.5 rounded-2xl border border-[#e6e2da] bg-white p-4 text-xs text-[#4a4945] sm:mt-8 sm:space-y-3 sm:p-6">
              <p>
                <span className="font-semibold text-[#1a1a18]">
                  Advisory Office:
                </span>{' '}
                Civil Lines, Nagpur, Maharashtra 440001
              </p>
              <p className="break-all sm:break-normal">
                <span className="font-semibold text-[#1a1a18]">Email:</span>{' '}
                advisory@pantheraproperties.example
              </p>
              <p>
                <span className="font-semibold text-[#1a1a18]">Phone:</span>{' '}
                +91 98765 43210 (Mon–Sat, 9:30 AM – 6:30 PM IST)
              </p>
            </div>
          </MotionReveal>

          <MotionReveal direction="up" delayMs={90} className="min-w-0 rounded-2xl border border-[#e6e2da] bg-white p-4 sm:p-8">
            <EnquiryForm />
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
