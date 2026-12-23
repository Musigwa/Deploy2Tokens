import { expect } from "chai";
import { network } from "hardhat";

const { ethers } = await network.create();

describe("VoucherToken (ERC-20)", function () {
    it("allows owner to mint tokens and updates balanceOf", async function () {
        const [owner, recipient] = await ethers.getSigners();
        const voucher = await ethers.deployContract("VoucherToken", [owner.address]);

        const amount = ethers.parseUnits("100", 18);
        await voucher.connect(owner).mint(recipient.address, amount);

        expect(await voucher.balanceOf(recipient.address)).to.equal(amount);
    });

    it("reverts when a non-owner tries to mint", async function () {
        const [owner, stranger] = await ethers.getSigners();
        const voucher = await ethers.deployContract("VoucherToken", [owner.address]);

        await expect(
            voucher.connect(stranger).mint(stranger.address, ethers.parseUnits("50", 18))
        ).to.be.revertedWithCustomError(voucher, "OwnableUnauthorizedAccount");
    });
});
