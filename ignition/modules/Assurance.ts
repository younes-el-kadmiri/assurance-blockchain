import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

const AssuranceModule = buildModule("AssuranceModule", (m) => {
  // La prime = 0.01 ETH (en wei)
const prime = m.getParameter("prime", 1000000000000000n);;

  const assurance = m.contract("Assurance", [prime]);

  return { assurance };
});

export default AssuranceModule;