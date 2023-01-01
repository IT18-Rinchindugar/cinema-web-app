import Link from "next/link";
import Logo from "@/components/elements/logo";
import Container from "@/components/elements/container";
import { Heading } from "@/components/elements/typography";
import NavMenu from "@/components/elements/menu";
import { NavMenuItem } from "@/types/elements/Menu";

function Navbar() {
  const headers: NavMenuItem[] = [
    {
      label: "Эхлэл",
      path: "/",
    },
    {
      label: "Мэдээ, мэдээлэл",
      path: "/articles",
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
    <header className="fixed top-0 z-50 core-lg w-full">
      <Container>
        <div className="flex items-center h-16 lg:h-24">
          <div className="w-2/6 items-center">
            <Link href="/">
              <section className="w-[18rem] lg:w-[30rem] mt-3">
                <Logo size={350} />
              </section>
            </Link>
          </div>
          <div className={`hidden lg:flex align-center justify-center w-4/6`}>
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
          <div className="flex lg:hidden justify-end w-4/6">
            <NavMenu headers={headers} />
          </div>
        </div>
      </Container>
    </header>
  );
}

export default Navbar;
