import Image from "next/image";
import Link from "next/link";
import Logo from "assets/images/Logo.svg";
import Container from "@/components/elements/container";
import { Heading } from "@/components/elements/typography";

function Navbar() {
  const headers = [
    {
      label: "Эхлэл",
      path: "/",
    },
    {
      label: "Мэдээ, мэдээлэл",
      path: "/news",
    },
    {
      label: "Захиалах",
      path: "/movies",
    },
    {
      label: "Бидний тухай",
      path: "/about",
    },
    {
      label: "Холбоо барих",
      path: "/contact",
    },
  ];

  return (
    <header className="core-lg">
      <Container>
        <div className="flex items-center h-24">
          <div className="w-2/6 items-center">
            <Link href="/">
              <Image
                src="/logo.png"
                className="mt-8"
                width={386}
                height={142}
                alt=""
              />
            </Link>
          </div>
          <div className={`flex align-center justify-center w-4/6`}>
            {headers.map((header) => (
              <Link
                href={header.path}
                key={header.path}
                className="ml-6 xl:ml-9"
              >
                <Heading
                  label={header.label}
                  type="h5"
                  color="white"
                  className="xl:h4 uppercase hover:text-primary"
                />
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </header>
  );
}

export default Navbar;
