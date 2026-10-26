import { OTPEmailType } from "@/types/auth.type";
import { subjectMap } from "@/utils/auth-helper";
import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Link,
  Preview,
  Section,
  Tailwind,
  Text,
} from "react-email";

const copyrightYear = new Date().getFullYear();

export type OTPEmailProps = {
  otp?: string;
  appName?: string;
  type: OTPEmailType;
};

export default function OTPEmailTemplate({
  type,
  otp = "123456",
  appName = "Job Tracker App",
}: OTPEmailProps) {
  return (
    <Tailwind>
      <Html lang="en">
        <Head />
        <Preview>
          {subjectMap[type]} for {appName}
        </Preview>

        <Body className="bg-gray-50 font-sans">
          <Container className="mx-auto max-w-md px-4 py-8">
            {/* Header */}
            <Section className="mb-8 text-center">
              <Heading className="text-2xl font-bold text-gray-900">
                {appName}
              </Heading>
            </Section>

            {/* Main Card */}
            <Section className="rounded-lg border border-gray-200 bg-white p-8">
              <Heading className="mb-4 text-xl font-semibold text-gray-900">
                {subjectMap[type]}
              </Heading>

              <Text className="mb-6 text-gray-600">
                Use the following code to{" "}
                <span className="lowercase">{subjectMap[type]}</span>. This code
                will expire in 10 minutes.
              </Text>

              {/* OTP Code */}
              <Section className="mb-6 rounded-lg border border-gray-200 bg-gray-50 px-4 py-6 text-center">
                <Text className="m-0 text-4xl font-bold tracking-[8px] text-gray-900">
                  {otp}
                </Text>
              </Section>

              <Text className="text-sm text-gray-500">
                If you didn&apos;t request this code, you can safely ignore this
                email. Your account remains secure.
              </Text>
            </Section>

            {/* Footer */}
            <Section className="mt-8 text-center">
              <Text className="mb-2 text-xs text-gray-400">
                You&apos;re receiving this email because you requested a
                verification code for {appName}.
              </Text>
              <Text className="text-xs text-gray-400">
                © {copyrightYear}{" "}
                <Link href="https://github.com/21Chillie">Chillie</Link>. All
                rights reserved.
              </Text>
            </Section>
          </Container>
        </Body>
      </Html>
    </Tailwind>
  );
}
