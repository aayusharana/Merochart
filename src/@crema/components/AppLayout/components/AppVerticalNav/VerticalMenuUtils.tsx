import { NavLink, useLocation } from "react-router-dom";
import React, { useState } from "react";
import { MessageFormatElement } from "react-intl";
import { RouterConfigData } from "@crema/types/models/Apps";

const renderMenuItemChildren = (
  item: RouterConfigData,
  messages: Record<string, string> | Record<string, MessageFormatElement[]>
) => {
  const [isActive, setIsActive] = useState(false);
  const { icon, messageId, url } = item;
  const location = useLocation();

  const clickUrl = (url: any) => {
    const urls = url.includes("/");
    const active = location.pathname === urls;
    setIsActive(active);
  };

  if (url && url.includes("/")) {
    // child (vitra ko items portfolio haru)
    return {
      key: item.id,
      label: (
        <NavLink
          to={url}
          className={({ isActive }) =>
            isActive
              ? "text-blue px-4 py-2 w-full rounded"
              : " text-black w-full px-4 py-2 rounded"
          }
          style={({ isActive }) => ({
            color: isActive ? "#0A8FDC" : "black",
            font: isActive ? "bold" : "normal",
            // backgroundColor: isActive ? "rgba(10, 143, 220, 0.1)" : "",
            // border: isActive ? "1px solid #0A8FDC" : "none"
          })}
          onClick={() => clickUrl(url)}
        >
          {/* Icon */}
          {icon &&
            (React.isValidElement(icon) ? (
              <span className="ant-menu-item-icon">{icon}</span>
            ) : (
              <span className="ant-menu-item-icon" />
            ))}

          {/* Label */}
          <span
            data-testid={`${messageId.toLowerCase()}-nav`}
            className="text-sm w-full"
          >
            {item?.title}
          </span>
        </NavLink>
      ),
    };
  } 
  // else {
  //   // parent (like application)
  //   return {
  //     key: item.id,
  //     label: (
  //       <span
  //         data-testid={`${messageId.toLowerCase()}-nav`}
  //         className="text-sm bg-blue-500"
  //       >
  //         {messages[messageId] as string}
  //       </span>
  //     ),
  //   };
  // }
};

const renderMenuItem: any = (
  item: RouterConfigData,
  messages: Record<string, string> | Record<string, MessageFormatElement[]>
) => {
  return item.type === "collapse"
    ? {
        ...renderMenuItemChildren(item, messages),
        children: item.children?.map((item) => renderMenuItem(item, messages)),
        type: "item",
      }
    : {
        ...renderMenuItemChildren(item, messages),
      };
};

const renderMenu = (
  item: RouterConfigData,
  messages: Record<string, string> | Record<string, MessageFormatElement[]>
) => {
  return item.type === "group"
    ? {
        ...renderMenuItemChildren(item, messages),
        children: item.children?.map((item) => renderMenuItem(item, messages)),
        type: "group",
      }
    : {
        exact: item.exact,
        ...renderMenuItemChildren(item, messages),
      };
};

export const getRouteMenus = (
  routesConfig: RouterConfigData[],
  messages: Record<string, string> | Record<string, MessageFormatElement[]>
) => {
  return routesConfig.map((route) => renderMenuItem(route, messages));
};


