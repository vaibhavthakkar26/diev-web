"use client";
import React from "react";
import Button from "../ui/Button";
import CallSvg from "../assets/svg/callSvg";

const StickyCallbackButton = ({
  requestCallBack,
}: {
  requestCallBack: () => void;
}) => {
  const handleCallback = () => {
    requestCallBack();
    // Add your callback logic here
    console.log("Callback requested");
  };

  return (
    <div className="fixed flex bottom-4 right-4 z-50">
      <Button
        onClick={handleCallback}
        variant="outline"
        size="sm"
        className="flex"
        startIcon={<CallSvg />}
      >
        Request Callback
      </Button>
    </div>
  );
};

export default StickyCallbackButton;
