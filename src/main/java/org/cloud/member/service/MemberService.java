package org.cloud.member.service;

import org.cloud.member.dto.MemberDto;

public interface MemberService {
	void insertMember(MemberDto member) throws Exception;
}
