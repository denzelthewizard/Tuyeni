import type { ReactNode } from "react";
import { COMPANY } from "@/lib/site";

export function PrivacyBody() {
  return (
    <>
      <p className="text-sm text-muted">Last updated: {COMPANY.legalUpdated}</p>
      <H>1. Our Commitment to Your Privacy</H>
      <P>
        Tuyeni Technologies CC (“Tuyeni,” “we,” “us,” or “our”) is committed to protecting
        the privacy and security of your personal information (“Personal Data”). This Privacy
        Policy explains how we collect, use, share, and protect your data when you use the
        Tuyeni Platform.
      </P>
      <P>
        Our data practices are designed to comply with Article 13 of the Constitution of the
        Republic of Namibia and align with the principles of international data protection
        standards.
      </P>
      <H>2. Information We Collect</H>
      <h3 className="mt-6 font-display text-lg font-medium">A. Information You Provide</h3>
      <Ul>
        <Li>
          <strong>Registration Data:</strong> Name, email, phone number, profile picture,
          payment method details.
        </Li>
        <Li>
          <strong>Third-Party Provider Data:</strong> In addition to the above, we collect and
          process copies of your Driver’s License, Public Driving Permit, Vehicle Certificate
          of Roadworthiness, proof of vehicle and passenger liability insurance, and results
          from third-party background checks.
        </Li>
        <Li>
          <strong>Communications:</strong> Information you provide when you contact support,
          provide ratings, or otherwise communicate with us.
        </Li>
      </Ul>
      <h3 className="mt-6 font-display text-lg font-medium">B. Information Collected Automatically</h3>
      <Ul>
        <Li>
          <strong>Precise Location Data:</strong> We collect your precise location data from
          your device when the app is running (foreground or background) to enable ride
          matching, navigation, customer support, and for safety and fraud prevention.
        </Li>
        <Li>
          <strong>Transaction Data:</strong> Details of your trips/deliveries, including date,
          time, distance, route, and Charges.
        </Li>
        <Li>
          <strong>Usage & Device Data:</strong> Information about your interaction with our
          Platform, including access times, app crashes, device model, operating system, and
          unique device identifiers.
        </Li>
      </Ul>
      <H>3. How We Use Your Information</H>
      <Ul>
        <Li>
          <strong>To Enable Our Services:</strong> To connect you with Third-Party Providers,
          process payments, and provide trip histories and receipts.
        </Li>
        <Li>
          <strong>To Maintain Safety and Security:</strong> To verify users, vet Third-Party
          Providers, prevent fraud, and utilize safety features like live trip tracking.
        </Li>
        <Li>
          <strong>For Customer Support & R&D:</strong> To resolve your issues, and to
          analyze data to improve and optimize the Platform.
        </Li>
        <Li>
          <strong>To Comply with Legal Obligations:</strong> To cooperate with law enforcement
          and regulatory authorities as required by Namibian law.
        </Li>
      </Ul>
      <H>4. How We Share Your Information</H>
      <P>Tuyeni does not sell your Personal Data. We may share it with:</P>
      <Ul>
        <Li>
          <strong>Other Users:</strong> We share your first name, photo, and pickup/drop-off
          locations with a Third-Party Provider to facilitate the service.
        </Li>
        <Li>
          <strong>Third-Party Service Providers:</strong> With trusted partners who perform
          services on our behalf, such as payment processors (e.g., PayGate, DPO Group), cloud
          hosting providers (e.g., AWS, Google Cloud), and background check services. These
          partners are contractually bound to protect your data.
        </Li>
        <Li>
          <strong>Legal & Regulatory Authorities:</strong> If required by Namibian law, a court
          order, or a valid governmental request.
        </Li>
      </Ul>
      <H>5. International Data Transfers</H>
      <P>
        Your Personal Data may be processed and stored on servers located outside Namibia by
        our trusted service providers. We take all necessary steps to ensure your data is
        treated securely and in accordance with this Policy, using legal mechanisms such as
        Standard Contractual Clauses to ensure an adequate level of data protection.
      </P>
      <H>6. Data Retention and Deletion</H>
      <P>
        We retain your data for as long as your Account is active and for a period thereafter
        to comply with our legal, tax, and security obligations. You may request the deletion
        of your Account via the app or by contacting us. Upon request, we will delete data we
        are not legally required to retain.
      </P>
      <H>7. Your Rights and Choices</H>
      <P>You have rights regarding your Personal Data:</P>
      <Ul>
        <Li>
          <strong>Access and Correction:</strong> You can access and update most of your
          information through your Account profile in the app.
        </Li>
        <Li>
          <strong>Location Control:</strong> You can disable location services on your device,
          but this will render the Platform’s core services non-functional.
        </Li>
        <Li>
          <strong>Marketing Opt-Out:</strong> You can unsubscribe from promotional
          communications at any time.
        </Li>
      </Ul>
      <H>8. Security</H>
      <P>
        We implement robust technical and organizational security measures, including data
        encryption and access controls, to protect your Personal Data against unauthorized
        access, loss, or destruction.
      </P>
      <H>9. Contact Us</H>
      <P>
        For any questions or concerns about this Privacy Policy or to exercise your data
        rights, please contact us. For the purposes of data protection, all inquiries should
        be directed to:
      </P>
      <address className="mt-4 not-italic border-l-2 border-accent pl-4 text-sm leading-relaxed text-muted">
        <strong className="text-fg">Privacy Enquiries</strong>
        <br />
        {COMPANY.legalName}
        <br />
        {COMPANY.address}
        <br />
        Email: {COMPANY.privacyEmail}
        <br />
        Phone: {COMPANY.phone}
      </address>
    </>
  );
}

export function TermsBody() {
  return (
    <>
      <p className="text-sm text-muted">Last updated: {COMPANY.legalUpdated}</p>
      <H>1. Agreement to Terms</H>
      <P>
        By accessing or using the Tuyeni Platform, you agree to be bound by these Terms of
        Service (“Terms”). These Terms constitute a legally binding agreement between you and
        Tuyeni Technologies CC. If you do not agree to these Terms, you may not access or use
        the Platform.
      </P>
      <H>2. The Tuyeni Platform</H>
      <P>
        The Tuyeni Platform provides a digital marketplace where persons who seek
        transportation to certain destinations (“Users”) can be matched with independent
        third-party providers of such services (“Third-Party Providers” or “Drivers”). YOU
        ACKNOWLEDGE THAT TUYENI DOES NOT PROVIDE TRANSPORTATION SERVICES OR FUNCTION AS A
        TRANSPORTATION CARRIER AND THAT ALL SUCH TRANSPORTATION SERVICES ARE PROVIDED BY
        INDEPENDENT THIRD-PARTY CONTRACTORS WHO ARE NOT EMPLOYED BY TUYENI.
      </P>
      <H>3. User Accounts</H>
      <P>
        To use most aspects of the Platform, you must register for and maintain an active
        personal user account (“Account”). You must be at least 18 years of age to obtain an
        Account. You agree to maintain accurate, complete, and up-to-date information in your
        Account. Your failure to maintain accurate Account information may result in your
        inability to access and use the Platform.
      </P>
      <H>4. User Conduct</H>
      <P>
        You agree to comply with all applicable laws when using the Platform. You will not, in
        your use of the Platform, cause nuisance, annoyance, inconvenience, or property
        damage, whether to the Third-Party Provider or any other party. In certain instances,
        you may be asked to provide proof of identity to access or use the Services, and you
        agree that you may be denied access to or use of the Services if you refuse to provide
        proof of identity.
      </P>
      <H>5. Disclaimers; Limitation of Liability; Indemnity</H>
      <P>
        THE SERVICES ARE PROVIDED “AS IS” AND “AS AVAILABLE.” TUYENI DISCLAIMS ALL
        REPRESENTATIONS AND WARRANTIES, EXPRESS, IMPLIED, OR STATUTORY, NOT EXPRESSLY SET OUT
        IN THESE TERMS. IN NO EVENT SHALL TUYENI’S TOTAL LIABILITY TO YOU IN CONNECTION WITH
        THE SERVICES FOR ALL DAMAGES, LOSSES AND CAUSES OF ACTION EXCEED THE TOTAL AMOUNT OF
        FARES PAID BY YOU.
      </P>
    </>
  );
}

export function DriverPolicyBody() {
  return (
    <>
      <p className="text-sm text-muted">Last updated: {COMPANY.legalUpdated}</p>
      <H>1. Driver Requirements</H>
      <P>
        To become a Third-Party Provider (“Driver”) on the Tuyeni Platform, all applicants
        must meet the following minimum requirements:
      </P>
      <Ul>
        <Li>Hold a valid Namibian Driver’s License appropriate for the class of vehicle they intend to use.</Li>
        <Li>Meet the minimum age requirement as stipulated by Namibian law for operating a transport service.</Li>
        <Li>Successfully pass a comprehensive third-party background check.</Li>
        <Li>
          Hold all necessary permits as required by local regulations for the specific type of
          service they wish to provide (e.g., Public Driving Permit for registered public
          transport services).
        </Li>
      </Ul>
      <H>2. Vehicle Requirements</H>
      <P>All vehicles registered on the Tuyeni Platform must meet the following criteria:</P>
      <Ul>
        <Li>Be in excellent cosmetic and mechanical condition.</Li>
        <Li>Hold a current and valid Certificate of Roadworthiness.</Li>
        <Li>
          Be covered by valid vehicle and passenger liability insurance that meets or exceeds
          the minimum requirements set by Namibian law.
        </Li>
        <Li>
          Pass an initial vehicle inspection at a Tuyeni-approved center, with subsequent
          periodic inspections as required.
        </Li>
      </Ul>
      <P>
        Specific vehicle requirements regarding the number of doors or vehicle type may vary
        depending on the service category the driver registers for (e.g., Economy, 4x4, XL, Business).
      </P>
      <H>3. Community Guidelines & Conduct</H>
      <P>
        As a representative of the Tuyeni brand, Drivers are expected to maintain the highest
        standards of professionalism, safety, and service. This includes, but is not limited
        to:
      </P>
      <Ul>
        <Li>Strict adherence to all Namibian traffic laws and regulations.</Li>
        <Li>Maintaining a clean, safe, and welcoming vehicle environment for all Users.</Li>
        <Li>Providing courteous and respectful service to all members of the community.</Li>
        <Li>
          Adhering to our zero-tolerance policy regarding the use of drugs or alcohol while
          using the platform.
        </Li>
      </Ul>
      <P>
        Failure to comply with these guidelines can result in temporary suspension or
        permanent deactivation from the Tuyeni Platform.
      </P>
    </>
  );
}

function H({ children }: { children: ReactNode }) {
  return <h2 className="mt-10 font-display text-2xl font-medium tracking-tight">{children}</h2>;
}
function P({ children }: { children: ReactNode }) {
  return <p className="mt-3 text-base leading-relaxed text-muted">{children}</p>;
}
function Ul({ children }: { children: ReactNode }) {
  return <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-muted">{children}</ul>;
}
function Li({ children }: { children: ReactNode }) {
  return <li>{children}</li>;
}
