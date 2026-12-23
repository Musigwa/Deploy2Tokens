import { expect } from "chai";
import { network } from "hardhat";

const { ethers } = await network.create();

describe("SkillBadge (Soulbound ERC-721)", function () {
    const SAMPLE_IPFS_URI = "ipfs://bafkreihdwdcefgh4dqkjv67uzcmw7ojee6xedzdetojuzjevtenxquvyku";

    it("mints badge to recipient, sets IPFS tokenURI, and updates balanceOf", async function () {
        const [owner, graduate] = await ethers.getSigners();
        const badge = await ethers.deployContract("SkillBadge", [owner.address]);

        await badge.connect(owner).mintBadge(graduate.address, SAMPLE_IPFS_URI);

        expect(await badge.ownerOf(0n)).to.equal(graduate.address);
        expect(await badge.balanceOf(graduate.address)).to.equal(1n);
        expect(await badge.tokenURI(0n)).to.equal(SAMPLE_IPFS_URI);
    });

    it("FAILS ON PURPOSE: reverts when holder tries to transfer the badge", async function () {
        const [owner, graduate, otherUser] = await ethers.getSigners();
        const badge = await ethers.deployContract("SkillBadge", [owner.address]);

        await badge.connect(owner).mintBadge(graduate.address, SAMPLE_IPFS_URI);

        await expect(
            badge.connect(graduate).transferFrom(graduate.address, otherUser.address, 0n)
        ).to.be.revertedWithCustomError(badge, "NonTransferableBadge");
    });
});
