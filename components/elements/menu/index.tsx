import { NavMenuItem } from "@/types/elements/Menu";
import { Menu, Transition } from "@headlessui/react";
import Link from "next/link";
import { Fragment } from "react";
import SvgMenu from "../icons/Menu";

type NavMenuProps = {
  headers: NavMenuItem[];
};

export default function NavMenu(props: NavMenuProps) {
  const { headers } = props;
  return (
    <div>
      <Menu as="div" className="relative inline-block text-left">
        <Menu.Button className="!outline-none">
          <SvgMenu width={28} height={20} />
        </Menu.Button>
        <Transition
          as={Fragment}
          enter="transition ease-out duration-100"
          enterFrom="transform opacity-0 scale-95"
          enterTo="transform opacity-100 scale-100"
          leave="transition ease-in duration-75"
          leaveFrom="transform opacity-100 scale-100"
          leaveTo="transform opacity-0 scale-95"
        >
          <Menu.Items className="absolute !outline-none right-0 mt-2 w-56 origin-top-right divide-y divide-gray-100 rounded-md bg-white">
            <div className="px-1 py-1 ">
              {headers.map((header) => (
                <Menu.Item key={header.path}>
                  {({ active }) => (
                    <Link href={header.path}>
                      <section
                        className={`${
                          active
                            ? "bg-violet-500 text-color-2"
                            : "text-gray-900 text-background"
                        } group flex w-full items-center rounded-md px-2 py-2 text-sm`}
                      >
                        {header.label}
                      </section>
                    </Link>
                  )}
                </Menu.Item>
              ))}
            </div>
          </Menu.Items>
        </Transition>
      </Menu>
    </div>
  );
}
