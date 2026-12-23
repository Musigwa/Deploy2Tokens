import { network } from "hardhat";

const { ethers } = await network.create("sepolia");

async function main() {
    const [deployer] = await ethers.getSigners();
    console.log("Deploying with account:", deployer.address);

    const BADGE_IPFS_URI = "ipfs://bafkreib34l7hjyjpsn7nttqwqgd4754jy7iyywp6kth5ig6bticoso6hby";

    // 1. Deploy and mint ERC-20 VoucherToken
    const voucher = await ethers.deployContract("VoucherToken", [deployer.address]);
    await voucher.waitForDeployment();
    const voucherAddr = await voucher.getAddress();
    console.log("VoucherToken deployed to:", voucherAddr);

    const mintAmount = ethers.parseUnits("100", 18);
    await (await voucher.mint(deployer.address, mintAmount)).wait();
    const vchrBalance = await voucher.balanceOf(deployer.address);
    console.log("Minted 100 VCHR. Balance:", ethers.formatUnits(vchrBalance, 18));

    // 2. Deploy and mint Non-Transferable ERC-721 SkillBadge
    const badge = await ethers.deployContract("SkillBadge", [deployer.address]);
    await badge.waitForDeployment();
    const badgeAddr = await badge.getAddress();
    console.log("SkillBadge deployed to:", badgeAddr);

    await (await badge.mintBadge(deployer.address, BADGE_IPFS_URI)).wait();
    console.log("Minted SkillBadge #0. Balance:", (await badge.balanceOf(deployer.address)).toString());
    console.log("SkillBadge #0 tokenURI:", await badge.tokenURI(0n));

    // 3. Demonstrate failed transfer on purpose
    const dummyRecipient = "0x000000000000000000000000000000000000dEaD";
    try {
        console.log("Attempting transfer of non-transferable SkillBadge #0...");
        await badge.transferFrom.staticCall(deployer.address, dummyRecipient, 0n);
    } catch (error: unknown) {
        const err = error as { data?: string; info?: { error?: { data?: string } } };
        const revertData = err?.data ?? err?.info?.error?.data;
        const decoded =
            revertData && revertData.startsWith("0x")
                ? badge.interface.parseError(revertData)
                : null;

        console.log(
            "Transfer failed as expected (Soulbound):",
            decoded ? `${decoded.name}()` : "Reverted with NonTransferableBadge()"
        );
    }

}

main().catch((err) => {
    console.error(err);
    process.exitCode = 1;
});
