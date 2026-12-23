// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import {ERC721} from "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import {ERC721URIStorage} from "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

contract SkillBadge is ERC721URIStorage, Ownable {
    error NonTransferableBadge();

    uint256 private _nextTokenId;

    constructor(
        address initialOwner
    ) ERC721("Skill Badge", "SKILL") Ownable(initialOwner) {}

    function mintBadge(
        address to,
        string calldata ipfsUri
    ) external onlyOwner returns (uint256) {
        uint256 tokenId = _nextTokenId++;
        _safeMint(to, tokenId);
        _setTokenURI(tokenId, ipfsUri);
        return tokenId;
    }

    // Blocks all transfers after minting (Soulbound)
    function _update(
        address to,
        uint256 tokenId,
        address auth
    ) internal override returns (address) {
        address from = _ownerOf(tokenId);
        if (from != address(0) && to != address(0)) {
            revert NonTransferableBadge();
        }
        return super._update(to, tokenId, auth);
    }
}
