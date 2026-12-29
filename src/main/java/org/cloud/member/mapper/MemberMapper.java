package org.cloud.member.mapper;


import org.apache.ibatis.annotations.Mapper;
import org.cloud.member.dto.MemberDto;

@Mapper
public interface MemberMapper {

	
	void insertMember(MemberDto member) throws Exception;
}
